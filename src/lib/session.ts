import { getServerSession } from "next-auth";
import { cache } from "react";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

/**
 * Usuario de la sesión actual, con su despacho, leído de la base de datos.
 * El rol y el estado se leen aquí en cada petición (no del token), así un
 * cambio de rol o una baja aplica de inmediato.
 * `cache` evita repetir la consulta entre layout y página en la misma petición.
 */
export const getCurrentUser = cache(async () => {
  const session = await getServerSession(authOptions);
  const id = session?.user?.id;
  if (!id) return null;
  return prisma.user.findUnique({ where: { id }, include: { despacho: true } });
});

export type CurrentUser = NonNullable<Awaited<ReturnType<typeof getCurrentUser>>>;
