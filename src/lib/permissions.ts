import { redirect } from "next/navigation";
import type { Role } from "@/generated/prisma/client";
import { isDemoMode } from "@/lib/demo";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, type CurrentUser } from "@/lib/session";

/*
 * Lógica de permisos centralizada. Reglas:
 *  1. El despachoId va SIEMPRE en el filtro, también para el ADMIN.
 *  2. ABOGADO: además filtra por abogadoId = su propio id.
 *  3. Búsquedas por id: findFirst({ id, ...scope }), nunca findUnique({ id }).
 *     Si el registro es ajeno, la query devuelve null igual que si no existiera.
 */

export interface ScopeUser {
  id: string;
  role: Role;
  despachoId: string;
}

export type Scope = { despachoId: string } | { despachoId: string; abogadoId: string };

/** Fragmento `where` que TODA query sobre modelos de trabajo debe incluir. */
export function getScope(user: ScopeUser): Scope {
  return user.role === "ADMIN"
    ? { despachoId: user.despachoId } // ADMIN: todo el despacho
    : { despachoId: user.despachoId, abogadoId: user.id }; // ABOGADO: solo lo suyo
}

export function canUseApp(user: CurrentUser): boolean {
  // Versión demo: no hay suscripciones; basta con que el usuario esté activo.
  if (isDemoMode()) return user.activo;
  return user.activo && user.despacho.status === "ACTIVE";
}

/** Para páginas del dashboard: usuario con acceso o redirección. */
export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login?callbackUrl=/dashboard");
  if (!canUseApp(user)) redirect("/cuenta-inactiva");
  return user;
}

/** Para páginas exclusivas de un rol (p. ej. Ajustes solo ADMIN). */
export async function requireRole(role: Role): Promise<CurrentUser> {
  const user = await requireUser();
  if (user.role !== role) redirect("/dashboard?acceso=denegado");
  return user;
}

/** Para API routes: el usuario con acceso, o null (la ruta responde 401/403). */
export async function getApiUser(): Promise<{ user: CurrentUser | null; status: 200 | 401 | 403 }> {
  const user = await getCurrentUser();
  if (!user) return { user: null, status: 401 };
  if (!canUseApp(user)) return { user: null, status: 403 };
  return { user, status: 200 };
}

/** Expediente con su detalle, solo si está dentro del alcance del usuario. */
export function getExpedienteForUser(user: ScopeUser, id: string) {
  return prisma.expediente.findFirst({
    where: { id, ...getScope(user) },
    include: {
      cliente: true,
      abogado: { select: { id: true, name: true, email: true } },
      plazos: { orderBy: { fechaVencimiento: "asc" } },
      documentos: { orderBy: { createdAt: "desc" } },
      tareas: { orderBy: { createdAt: "desc" } },
    },
  });
}

/** Cliente con sus expedientes, solo si está dentro del alcance del usuario. */
export function getClienteForUser(user: ScopeUser, id: string) {
  return prisma.cliente.findFirst({
    where: { id, ...getScope(user) },
    include: {
      abogado: { select: { id: true, name: true, email: true } },
      // Los expedientes también se filtran: un cliente podría tener asuntos con otro abogado.
      expedientes: { where: getScope(user), orderBy: { updatedAt: "desc" } },
      consultas: { where: getScope(user), orderBy: { createdAt: "desc" } },
    },
  });
}
