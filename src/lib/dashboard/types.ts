export interface DashboardStats {
  expedientesActivos: number;
  tareasPendientes: number;
  plazosProximos: number;
  porCobrar: number; // MXN
}

export type PriorityType = "vencimiento" | "documento" | "consulta";

export interface PriorityItemData {
  id: string;
  type: PriorityType;
  title: string;
  detail: string;
  href: string;
}

export type DeadlineStatus = "VENCE_HOY" | "PROXIMO" | "EN_PROCESO" | "PENDIENTE";

export interface DeadlineItemData {
  id: string;
  expediente: string; // "EXP-024 · Divorcio"
  descripcion: string;
  status: DeadlineStatus;
  fecha: string; // ya formateada: "28 oct."
  href: string;
}

export type ActivityType = "DOCUMENTO_RECIBIDO" | "PAGO_REGISTRADO" | "TAREA_ASIGNADA" | "PLAZO_CREADO";

export interface ActivityItemData {
  id: string;
  tipo: ActivityType;
  descripcion: string;
  cuando: string; // ya formateado: "Hoy", "Hace 2 días"
  href?: string;
}

export type DashboardData =
  | { role: "ADMIN"; isDemo: boolean; stats: DashboardStats; prioridades: PriorityItemData[] }
  | {
      role: "ABOGADO";
      isDemo: boolean;
      stats: DashboardStats;
      vencimientos: DeadlineItemData[];
      actividad: ActivityItemData[];
    };
