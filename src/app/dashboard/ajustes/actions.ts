"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@/generated/prisma/client";
import { sendEmail } from "@/lib/email/send";
import { invitationEmail } from "@/lib/email/templates";
import { requireRole } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { countActiveSeats, seatLimit, seatLimitMessage } from "@/lib/team";
import { createPasswordToken, passwordLink } from "@/lib/tokens";

/*
 * Gestión del equipo. Cada acción vuelve a validar en el servidor que quien la
 * ejecuta es ADMIN y que el usuario afectado es un ABOGADO de SU despacho.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface InviteState {
  ok?: string;
  error?: string;
}

type Admin = Awaited<ReturnType<typeof requireRole>>;

async function sendInvitation(admin: Admin, user: { id: string; email: string }) {
  const token = await createPasswordToken(user.id, "INVITE");
  await sendEmail(
    invitationEmail(user.email, admin.despacho.nombre, admin.name ?? admin.email, passwordLink(token)),
  );
}

/** Crea al abogado (pendiente de definir contraseña) y le envía la invitación. */
export async function invitarAbogado(_prev: InviteState, formData: FormData): Promise<InviteState> {
  const admin = await requireRole("ADMIN");
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (!name) return { error: "Escribe el nombre del abogado." };
  if (!EMAIL_RE.test(email)) return { error: "Escribe un correo electrónico válido." };

  const limit = seatLimit(admin.despacho.plan);

  let result: { error: string } | { user: { id: string; email: string } };
  try {
    // Serializable: dos invitaciones simultáneas no pueden rebasar el límite.
    result = await prisma.$transaction(
      async (tx) => {
        const existing = await tx.user.findUnique({ where: { email } });
        if (existing) {
          return {
            error:
              existing.despachoId === admin.despachoId
                ? "Ese correo ya forma parte de tu despacho."
                : "Ese correo ya tiene una cuenta en Lexova. Pide al abogado que use otro correo.",
          };
        }
        if (limit !== null && (await countActiveSeats(tx, admin.despachoId)) >= limit) {
          return { error: seatLimitMessage(admin.despacho.plan, limit) };
        }
        const user = await tx.user.create({
          data: { email, name, role: "ABOGADO", despachoId: admin.despachoId },
        });
        return { user };
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    );
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && (err.code === "P2002" || err.code === "P2034")) {
      return { error: "No se pudo completar la invitación. Intenta de nuevo." };
    }
    throw err;
  }

  if ("error" in result) return result;

  revalidatePath("/dashboard/ajustes");
  try {
    await sendInvitation(admin, result.user);
  } catch (err) {
    console.error("Error enviando la invitación", err);
    return {
      error: `${email} quedó registrado, pero no pudimos enviar el correo. Usa «Reenviar invitación» más tarde.`,
    };
  }
  return { ok: `Invitación enviada a ${email}.` };
}

/** Genera un enlace nuevo para una invitación que aún no se acepta. */
export async function reenviarInvitacion(formData: FormData) {
  const admin = await requireRole("ADMIN");
  const userId = String(formData.get("userId") ?? "");

  const user = await prisma.user.findFirst({
    where: { id: userId, despachoId: admin.despachoId, role: "ABOGADO", activo: true, passwordHash: null },
  });
  if (!user) redirect("/dashboard/ajustes?aviso=no-encontrado");

  try {
    await sendInvitation(admin, user);
  } catch (err) {
    console.error("Error reenviando la invitación", err);
    redirect("/dashboard/ajustes?aviso=error-correo");
  }
  redirect("/dashboard/ajustes?aviso=reenviada");
}

/** Desactiva (libera su lugar) o reactiva (respetando el límite) a un abogado. */
export async function cambiarEstadoAbogado(formData: FormData) {
  const admin = await requireRole("ADMIN");
  const userId = String(formData.get("userId") ?? "");
  const activar = formData.get("activar") === "true";

  const limit = seatLimit(admin.despacho.plan);

  const outcome = await prisma.$transaction(
    async (tx) => {
      // Solo abogados de este despacho: el ADMIN no puede desactivarse a sí mismo ni a otro ADMIN.
      const user = await tx.user.findFirst({
        where: { id: userId, despachoId: admin.despachoId, role: "ABOGADO" },
      });
      if (!user) return "no-encontrado";
      if (user.activo === activar) return activar ? "reactivado" : "desactivado";

      if (activar && limit !== null && (await countActiveSeats(tx, admin.despachoId)) >= limit) {
        return "limite";
      }

      await tx.user.update({ where: { id: user.id }, data: { activo: activar } });
      if (!activar) {
        // Invalida invitaciones o enlaces de contraseña pendientes.
        await tx.passwordToken.updateMany({ where: { userId: user.id, usedAt: null }, data: { usedAt: new Date() } });
      }
      return activar ? "reactivado" : "desactivado";
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
  );

  revalidatePath("/dashboard/ajustes");
  redirect(`/dashboard/ajustes?aviso=${outcome}`);
}
