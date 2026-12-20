import { createHash, randomBytes } from "node:crypto";
import { prisma } from "@/lib/prisma";

type TokenType = "SET_PASSWORD" | "RESET_PASSWORD" | "INVITE";

const TTL_MS: Record<TokenType, number> = {
  SET_PASSWORD: 24 * 60 * 60 * 1000, // 24 h
  RESET_PASSWORD: 60 * 60 * 1000, // 1 h
  INVITE: 7 * 24 * 60 * 60 * 1000, // 7 días
};

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/**
 * Crea un token de un solo uso y devuelve el valor en claro (solo para el email).
 * Invalida los tokens anteriores del mismo tipo para ese usuario.
 */
export async function createPasswordToken(userId: string, type: TokenType): Promise<string> {
  const token = randomBytes(32).toString("base64url");

  await prisma.passwordToken.deleteMany({ where: { userId, type, usedAt: null } });
  await prisma.passwordToken.create({
    data: {
      userId,
      type,
      tokenHash: hashToken(token),
      expiresAt: new Date(Date.now() + TTL_MS[type]),
    },
  });

  return token;
}

/**
 * Marca el token como usado de forma atómica y devuelve el userId,
 * o null si no existe, ya se usó o expiró.
 */
export async function consumePasswordToken(token: string): Promise<string | null> {
  const tokenHash = hashToken(token);
  const now = new Date();

  const claimed = await prisma.passwordToken.updateMany({
    where: { tokenHash, usedAt: null, expiresAt: { gt: now } },
    data: { usedAt: now },
  });
  if (claimed.count !== 1) return null;

  const record = await prisma.passwordToken.findUnique({ where: { tokenHash } });
  return record?.userId ?? null;
}

export function passwordLink(token: string): string {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  return `${base}/definir-contrasena?token=${encodeURIComponent(token)}`;
}
