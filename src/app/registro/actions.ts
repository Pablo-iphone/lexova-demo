"use server";

import bcrypt from "bcryptjs";
import { isDemoMode } from "@/lib/demo";
import { MAX_PASSWORD_BYTES, MIN_PASSWORD_LENGTH } from "@/lib/password-rules";
import { prisma } from "@/lib/prisma";
import { crearDatosDeEjemplo } from "@/lib/sample-data";

export type RegistroState = { ok: false; error: string | null } | { ok: true; email: string };

const TZ = "America/Mexico_City";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Crea una cuenta demo: un despacho propio (activo, sin Stripe), su ADMIN y
 * datos de ejemplo ficticios. Solo funciona con NEXT_PUBLIC_DEMO_MODE=true.
 * El formulario inicia sesión con NextAuth después de un registro exitoso.
 */
export async function registrarCuentaDemo(_prev: RegistroState, form: FormData): Promise<RegistroState> {
  if (!isDemoMode()) return { ok: false, error: "El registro abierto solo está disponible en la versión demo." };

  // Campo trampa para bots: un humano no lo ve ni lo llena.
  if (String(form.get("sitio_web") ?? "") !== "") return { ok: false, error: "No se pudo crear la cuenta." };

  const nombre = String(form.get("nombre") ?? "").trim().slice(0, 80);
  const despacho = String(form.get("despacho") ?? "").trim().slice(0, 80) || "Mi despacho (demo)";
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm") ?? "");
  const acepta = form.get("acepta") === "on";

  if (!nombre) return { ok: false, error: "Escribe tu nombre." };
  if (!EMAIL_RE.test(email) || email.length > 120) return { ok: false, error: "Escribe un correo válido." };
  if (password.length < MIN_PASSWORD_LENGTH)
    return { ok: false, error: `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.` };
  if (Buffer.byteLength(password, "utf8") > MAX_PASSWORD_BYTES)
    return { ok: false, error: "La contraseña es demasiado larga." };
  if (password !== confirm) return { ok: false, error: "Las contraseñas no coinciden." };
  if (!acepta) return { ok: false, error: "Debes aceptar el aviso de versión demo para continuar." };

  const existe = await prisma.user.findUnique({ where: { email }, select: { id: true } });
  if (existe) return { ok: false, error: "Ya existe una cuenta con ese correo. Inicia sesión." };

  const passwordHash = await bcrypt.hash(password, 12);
  // Sufijo para que los correos de los abogados ficticios no choquen entre cuentas demo.
  const sufijo = crypto.randomUUID().slice(0, 8);

  try {
    await prisma.$transaction(
      async (tx) => {
        const nuevo = await tx.despacho.create({
          data: { nombre: despacho, plan: "PROFESIONAL", status: "ACTIVE", zonaHoraria: TZ },
        });
        const admin = await tx.user.create({
          data: { email, name: nombre, role: "ADMIN", passwordHash, despachoId: nuevo.id },
        });
        // Abogados ficticios sin contraseña: aparecen como "invitación pendiente" en Ajustes.
        const [a1, a2] = await Promise.all([
          tx.user.create({
            data: { email: `pedro.ramirez.${sufijo}@ejemplo.test`, name: "Lic. Pedro Ramírez (ficticio)", role: "ABOGADO", despachoId: nuevo.id },
          }),
          tx.user.create({
            data: { email: `ana.torres.${sufijo}@ejemplo.test`, name: "Lic. Ana Torres (ficticia)", role: "ABOGADO", despachoId: nuevo.id },
          }),
        ]);
        await crearDatosDeEjemplo(tx, {
          despachoId: nuevo.id,
          adminId: admin.id,
          abogadoIds: [a1.id, a2.id],
          zonaHoraria: TZ,
        });
      },
      { timeout: 30_000, maxWait: 10_000 },
    );
  } catch (err) {
    // Dos registros simultáneos con el mismo correo: gana uno.
    if ((err as { code?: string }).code === "P2002") {
      return { ok: false, error: "Ya existe una cuenta con ese correo. Inicia sesión." };
    }
    console.error("Error al crear la cuenta demo", err);
    return { ok: false, error: "No se pudo crear la cuenta. Intenta de nuevo." };
  }

  return { ok: true, email };
}
