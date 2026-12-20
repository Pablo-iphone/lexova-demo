import type { Prisma } from "@/generated/prisma/client";
import { PLAN_LABEL, PLANS, type DbPlan } from "@/lib/plans";
import { prisma } from "@/lib/prisma";

/*
 * Límite de abogados por plan. Cuentan TODOS los usuarios activos del despacho
 * (el ADMIN también es abogado), incluidas las invitaciones aún no aceptadas:
 * una invitación reserva su lugar hasta que se desactive.
 */

/** Abogados permitidos por el plan; null = sin límite (plan a la medida). */
export function seatLimit(plan: DbPlan): number | null {
  return PLANS.find((p) => p.dbPlan === plan)?.maxLawyers ?? null;
}

type Db = Prisma.TransactionClient | typeof prisma;

export function countActiveSeats(db: Db, despachoId: string): Promise<number> {
  return db.user.count({ where: { despachoId, activo: true } });
}

export function seatLimitMessage(plan: DbPlan, limit: number): string {
  return `Tu plan ${PLAN_LABEL[plan]} incluye hasta ${limit} abogados y ya los tienes todos. Desactiva a un abogado o cambia de plan para invitar a otro.`;
}
