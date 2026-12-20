// Fuente única de los planes. En la versión demo los precios son ilustrativos: no hay cobros.

export type PlanId = "esencial" | "profesional" | "despacho";
export type DbPlan = "ESENCIAL" | "PROFESIONAL" | "DESPACHO";

export interface PlanConfig {
  id: PlanId;
  dbPlan: DbPlan;
  name: string;
  tagline: string;
  /** Cargo mensual fijo en MXN; null = se cotiza. */
  price: number | null;
  /** Abogados incluidos; null = a la medida. */
  maxLawyers: number | null;
  features: string[];
  highlighted?: boolean;
}

export const PLANS: PlanConfig[] = [
  {
    id: "esencial",
    dbPlan: "ESENCIAL",
    name: "Esencial",
    tagline: "Para el abogado independiente y despachos que empiezan a ordenarse.",
    price: 2997,
    maxLawyers: 10,
    features: [
      "Gestión de expedientes digitales",
      "Agenda de plazos procesales con alertas",
      "Facturación básica y registro de tiempo",
      "Plantillas legales adaptadas a tu jurisdicción",
      "Soporte en español por correo",
    ],
  },
  {
    id: "profesional",
    dbPlan: "PROFESIONAL",
    name: "Profesional",
    tagline: "El plan recomendado para la mayoría de los despachos.",
    price: 3497,
    maxLawyers: 20,
    highlighted: true,
    features: [
      "Todo lo del plan Esencial",
      "Generador de documentos con IA",
      "Portal del cliente",
      "Reportes de horas, cobranza y rentabilidad",
      "Recordatorios automáticos de pago",
      "Soporte prioritario",
    ],
  },
  {
    id: "despacho",
    dbPlan: "DESPACHO",
    name: "Despacho",
    tagline: "Para equipos con necesidades avanzadas de control y cumplimiento.",
    price: null,
    maxLawyers: null,
    features: [
      "Todo lo del plan Profesional",
      "Control de roles avanzado",
      "Murallas éticas entre equipos",
      "Integraciones con calendario y contabilidad",
      "Acompañamiento en la migración",
    ],
  },
];

export function getPlan(id: unknown): PlanConfig | undefined {
  return PLANS.find((p) => p.id === id);
}

export function formatMXN(amount: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export const PLAN_LABEL: Record<DbPlan, string> = {
  ESENCIAL: "Esencial",
  PROFESIONAL: "Profesional",
  DESPACHO: "Despacho",
};
