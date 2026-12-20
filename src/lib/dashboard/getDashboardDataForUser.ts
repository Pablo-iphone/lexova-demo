import { addDays, daysUntil, formatShortDate, relativeDay, startOfDay } from "@/lib/dates";
import { getScope, type Scope, type ScopeUser } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { isDashboardDemo, MOCK_ABOGADO, MOCK_ADMIN } from "./mock";
import type {
  ActivityItemData,
  DashboardData,
  DashboardStats,
  DeadlineItemData,
  DeadlineStatus,
  PriorityItemData,
} from "./types";

/** Días hacia adelante que cuentan como "plazo próximo" en las tarjetas. */
const PROXIMOS_DIAS = 7;
/** Días hacia adelante que se consideran prioridad o etiqueta "Próximo". */
const URGENTE_DIAS = 3;

/**
 * Datos del panel según el rol. Toda query aplica getScope(user):
 *  - ADMIN   → where { despachoId }              (todo el equipo)
 *  - ABOGADO → where { despachoId, abogadoId }   (solo su cartera)
 */
export async function getDashboardDataForUser(
  user: ScopeUser & { despacho: { zonaHoraria: string } },
): Promise<DashboardData> {
  if (isDashboardDemo()) return user.role === "ADMIN" ? MOCK_ADMIN : MOCK_ABOGADO;

  const tz = user.despacho.zonaHoraria;
  const scope = getScope(user);
  const stats = await getStats(scope, tz);

  if (user.role === "ADMIN") {
    return { role: "ADMIN", isDemo: false, stats, prioridades: await getPrioridades(scope, tz) };
  }

  const [vencimientos, actividad] = await Promise.all([getVencimientos(scope, tz), getActividad(scope, tz)]);
  return { role: "ABOGADO", isDemo: false, stats, vencimientos, actividad };
}

async function getStats(scope: Scope, tz: string): Promise<DashboardStats> {
  const today = startOfDay(new Date(), tz);

  const [expedientesActivos, tareasPendientes, plazosProximos, cobros] = await Promise.all([
    prisma.expediente.count({ where: { ...scope, estado: "ACTIVO" } }),
    prisma.tarea.count({ where: { ...scope, estado: { in: ["PENDIENTE", "EN_PROCESO"] } } }),
    prisma.plazo.count({
      where: {
        ...scope,
        estado: { not: "CUMPLIDO" },
        fechaVencimiento: { gte: today, lt: addDays(today, PROXIMOS_DIAS + 1) },
      },
    }),
    prisma.cobro.aggregate({
      where: { ...scope, estado: { in: ["PENDIENTE", "VENCIDO"] } },
      _sum: { monto: true },
    }),
  ]);

  return {
    expedientesActivos,
    tareasPendientes,
    plazosProximos,
    porCobrar: cobros._sum.monto?.toNumber() ?? 0,
  };
}

/** ADMIN: alertas de todo el equipo (vencimientos, documentos por revisar, consultas). */
async function getPrioridades(scope: Scope, tz: string): Promise<PriorityItemData[]> {
  const today = startOfDay(new Date(), tz);

  const [plazos, documentos, consultas] = await Promise.all([
    prisma.plazo.findMany({
      where: {
        ...scope,
        estado: { not: "CUMPLIDO" },
        fechaVencimiento: { gte: today, lt: addDays(today, URGENTE_DIAS + 1) },
      },
      include: { expediente: { select: { numero: true } }, abogado: { select: { name: true } } },
      orderBy: { fechaVencimiento: "asc" },
      take: 5,
    }),
    prisma.documento.findMany({
      where: { ...scope, estado: "PENDIENTE_REVISION" },
      include: { expediente: { select: { numero: true } } },
      orderBy: { createdAt: "asc" },
      take: 3,
    }),
    prisma.consulta.findMany({
      where: { ...scope, respondida: false },
      include: { cliente: { select: { nombre: true } } },
      orderBy: { createdAt: "asc" },
      take: 3,
    }),
  ]);

  return [
    ...plazos.map<PriorityItemData>((p) => ({
      id: p.id,
      type: "vencimiento",
      title: "Revisar vencimiento procesal",
      detail: `Expediente ${p.expediente.numero} · ${p.titulo} · ${relativeDay(p.fechaVencimiento, tz)}${
        p.abogado.name ? ` · ${p.abogado.name}` : ""
      }`,
      href: `/dashboard/expedientes/${p.expedienteId}`,
    })),
    ...documentos.map<PriorityItemData>((d) => ({
      id: d.id,
      type: "documento",
      title: "Revisar documento pendiente",
      detail: `Expediente ${d.expediente.numero} · ${d.nombre}`,
      href: `/dashboard/expedientes/${d.expedienteId}`,
    })),
    ...consultas.map<PriorityItemData>((c) => ({
      id: c.id,
      type: "consulta",
      title: "Responder consulta de cliente",
      detail: `Cliente: ${c.cliente.nombre} · ${c.asunto}`,
      href: `/dashboard/clientes/${c.clienteId}`,
    })),
  ];
}

function deadlineStatus(estado: string, days: number): DeadlineStatus {
  if (estado === "EN_PROCESO") return "EN_PROCESO";
  if (days <= 0) return "VENCE_HOY";
  if (days <= URGENTE_DIAS) return "PROXIMO";
  return "PENDIENTE";
}

/** ABOGADO: sus próximos vencimientos. */
async function getVencimientos(scope: Scope, tz: string): Promise<DeadlineItemData[]> {
  const plazos = await prisma.plazo.findMany({
    where: { ...scope, estado: { not: "CUMPLIDO" }, fechaVencimiento: { gte: startOfDay(new Date(), tz) } },
    include: { expediente: { select: { numero: true, titulo: true } } },
    orderBy: { fechaVencimiento: "asc" },
    take: 5,
  });

  return plazos.map((p) => ({
    id: p.id,
    expediente: `${p.expediente.numero} · ${p.expediente.titulo}`,
    descripcion: p.titulo,
    status: deadlineStatus(p.estado, daysUntil(p.fechaVencimiento, tz)),
    fecha: formatShortDate(p.fechaVencimiento, tz),
    href: `/dashboard/expedientes/${p.expedienteId}`,
  }));
}

/** ABOGADO: eventos recientes de sus propios expedientes. */
async function getActividad(scope: Scope, tz: string): Promise<ActivityItemData[]> {
  const actividades = await prisma.actividad.findMany({
    where: scope,
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return actividades.map((a) => ({
    id: a.id,
    tipo: a.tipo,
    descripcion: a.descripcion,
    cuando: relativeDay(a.createdAt, tz),
    href: a.expedienteId ? `/dashboard/expedientes/${a.expedienteId}` : undefined,
  }));
}
