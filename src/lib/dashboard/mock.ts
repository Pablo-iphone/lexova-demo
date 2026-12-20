import type { DashboardData } from "./types";

// Datos de ejemplo SOLO para DASHBOARD_DEMO=true (ver getDashboardDataForUser).
// Nunca se muestran a un cliente real: sin esa variable, el panel usa la BD
// y, si no hay datos, muestra estados vacíos.

export const isDashboardDemo = () => process.env.DASHBOARD_DEMO === "true";

// TODO: reemplazar por datos reales una vez cargados expedientes en la BD
// (las queries reales ya existen en getDashboardDataForUser.ts).
export const MOCK_ADMIN: DashboardData = {
  role: "ADMIN",
  isDemo: true,
  stats: { expedientesActivos: 48, tareasPendientes: 12, plazosProximos: 3, porCobrar: 24500 },
  prioridades: [
    {
      id: "mock-p1",
      type: "vencimiento",
      title: "Revisar vencimiento procesal",
      detail: "Expediente EXP-024 · Confirmar fecha límite",
      href: "/dashboard/expedientes",
    },
    {
      id: "mock-p2",
      type: "documento",
      title: "Revisar documento pendiente",
      detail: "Expediente EXP-018 · Contestación de demanda",
      href: "/dashboard/expedientes",
    },
    {
      id: "mock-p3",
      type: "consulta",
      title: "Responder consulta de cliente",
      detail: "Cliente: María García",
      href: "/dashboard/clientes",
    },
  ],
};

// TODO: reemplazar por datos reales una vez cargados expedientes en la BD.
export const MOCK_ABOGADO: DashboardData = {
  role: "ABOGADO",
  isDemo: true,
  stats: { expedientesActivos: 18, tareasPendientes: 4, plazosProximos: 7, porCobrar: 12000 },
  vencimientos: [
    {
      id: "mock-v1",
      expediente: "EXP-024 · Divorcio",
      descripcion: "Revisar documentación y fecha límite",
      status: "PROXIMO",
      fecha: "28 oct.",
      href: "/dashboard/expedientes",
    },
    {
      id: "mock-v2",
      expediente: "EXP-031 · Asunto mercantil",
      descripcion: "Preparar escrito pendiente de revisión",
      status: "EN_PROCESO",
      fecha: "2 nov.",
      href: "/dashboard/expedientes",
    },
  ],
  actividad: [
    { id: "mock-a1", tipo: "DOCUMENTO_RECIBIDO", descripcion: "Nuevo documento recibido", cuando: "Hoy" },
    { id: "mock-a2", tipo: "PAGO_REGISTRADO", descripcion: "Pago registrado en un expediente", cuando: "Ayer" },
    { id: "mock-a3", tipo: "TAREA_ASIGNADA", descripcion: "Tarea asignada para revisión", cuando: "Hace 2 días" },
  ],
};
