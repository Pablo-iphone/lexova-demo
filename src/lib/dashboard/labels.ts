// Etiquetas en español para los enums de Prisma.

export const ESTADO_EXPEDIENTE: Record<string, string> = {
  ACTIVO: "Activo",
  EN_PAUSA: "En pausa",
  CERRADO: "Cerrado",
};

export const ESTADO_TAREA: Record<string, string> = {
  PENDIENTE: "Pendiente",
  EN_PROCESO: "En proceso",
  COMPLETADA: "Completada",
};

export const ESTADO_PLAZO: Record<string, string> = {
  PENDIENTE: "Pendiente",
  EN_PROCESO: "En proceso",
  CUMPLIDO: "Cumplido",
};

export const ESTADO_DOCUMENTO: Record<string, string> = {
  BORRADOR: "Borrador",
  PENDIENTE_REVISION: "Pendiente de revisión",
  APROBADO: "Aprobado",
};

export const ESTADO_COBRO: Record<string, string> = {
  PENDIENTE: "Pendiente",
  PAGADO: "Pagado",
  VENCIDO: "Vencido",
};

export const ROL: Record<string, string> = {
  ADMIN: "Administrador",
  ABOGADO: "Abogado",
};
