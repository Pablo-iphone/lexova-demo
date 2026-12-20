import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { MAX_PASSWORD_BYTES, MIN_PASSWORD_LENGTH } from "@/lib/password-rules";
import { prisma } from "@/lib/prisma";
import { consumePasswordToken } from "@/lib/tokens";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { token?: unknown; password?: unknown };
  const token = typeof body.token === "string" ? body.token : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!token) {
    return NextResponse.json({ error: "El enlace no es válido." }, { status: 400 });
  }
  if (password.length < MIN_PASSWORD_LENGTH || Buffer.byteLength(password) > MAX_PASSWORD_BYTES) {
    return NextResponse.json(
      { error: `La contraseña debe tener entre ${MIN_PASSWORD_LENGTH} y ${MAX_PASSWORD_BYTES} caracteres.` },
      { status: 400 },
    );
  }

  const userId = await consumePasswordToken(token);
  if (!userId) {
    return NextResponse.json(
      { error: "El enlace expiró o ya fue utilizado. Solicita uno nuevo." },
      { status: 400 },
    );
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.$transaction([
    prisma.user.update({ where: { id: userId }, data: { passwordHash } }),
    // Invalida cualquier otro enlace pendiente del usuario.
    prisma.passwordToken.updateMany({ where: { userId, usedAt: null }, data: { usedAt: new Date() } }),
  ]);

  return NextResponse.json({ ok: true });
}
