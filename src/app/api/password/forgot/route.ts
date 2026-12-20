import { NextResponse } from "next/server";
import { resetPasswordEmail } from "@/lib/email/templates";
import { sendEmail } from "@/lib/email/send";
import { prisma } from "@/lib/prisma";
import { createPasswordToken, passwordLink } from "@/lib/tokens";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { email?: unknown };
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Escribe un correo válido." }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (user) {
    try {
      const token = await createPasswordToken(user.id, "RESET_PASSWORD");
      await sendEmail(resetPasswordEmail(user.email, passwordLink(token)));
    } catch (err) {
      console.error("Error enviando el correo de restablecimiento", err);
      return NextResponse.json({ error: "No pudimos enviar el correo. Intenta más tarde." }, { status: 500 });
    }
  }

  // Misma respuesta exista o no la cuenta, para no revelar qué correos están registrados.
  return NextResponse.json({ ok: true });
}
