/**
 * Datos de ejemplo 100 % ficticios (clientes, expedientes, plazos, documentos,
 * tareas, cobros, consultas y actividad) para la versión demo.
 *
 * Los usan:
 *  - prisma/seed.ts → despacho de ejemplo "López & Asociados";
 *  - /registro      → cada cuenta demo nueva recibe su propia copia, aislada
 *                     del resto de los despachos.
 *
 * Usa imports relativos para que funcione también desde `tsx prisma/seed.ts`.
 */
import type { Prisma, PrismaClient } from "../generated/prisma/client";
import { addDays, startOfDay } from "./dates";

type Db = PrismaClient | Prisma.TransactionClient;

export interface SampleDataOptions {
  despachoId: string;
  /** El ADMIN del despacho: lleva un cliente propio. */
  adminId: string;
  /** Dos abogados del despacho, cada uno con su cartera. */
  abogadoIds: [string, string];
  zonaHoraria: string;
}

export async function crearDatosDeEjemplo(db: Db, opts: SampleDataOptions) {
  const { despachoId: d, adminId, zonaHoraria } = opts;
  const [abogado1, abogado2] = opts.abogadoIds;

  const today = startOfDay(new Date(), zonaHoraria);
  /** Fecha relativa a hoy, a mediodía (hora del despacho). */
  const day = (n: number) => new Date(addDays(today, n).getTime() + 12 * 60 * 60 * 1000);
  const ago = (n: number, hours = 10) => new Date(addDays(today, -n).getTime() + hours * 60 * 60 * 1000);

  const cliente = (nombre: string, abogadoId: string, email?: string, telefono?: string) =>
    db.cliente.create({ data: { nombre, email, telefono, despachoId: d, abogadoId } });

  const maria = await cliente("María García (ficticia)", abogado1, "maria.garcia@ejemplo.test", "55 0000 0001");
  const constructora = await cliente("Constructora Norte S.A. de C.V. (ficticia)", abogado1, "legal@constructora.ejemplo.test");
  const roberto = await cliente("Roberto Díaz (ficticio)", abogado2, "roberto.diaz@ejemplo.test", "55 0000 0002");
  const laura = await cliente("Laura Méndez (ficticia)", abogado2);
  const alfa = await cliente("Grupo Alfa (ficticio)", adminId, "contacto@grupoalfa.ejemplo.test");

  const expediente = (
    numero: string,
    titulo: string,
    materia: string,
    clienteId: string,
    abogadoId: string,
    estado: "ACTIVO" | "EN_PAUSA" | "CERRADO" = "ACTIVO",
  ) => db.expediente.create({ data: { numero, titulo, materia, estado, clienteId, despachoId: d, abogadoId } });

  const exp024 = await expediente("EXP-024", "Divorcio", "Familiar", maria.id, abogado1);
  const exp031 = await expediente("EXP-031", "Asunto mercantil", "Mercantil", constructora.id, abogado1);
  const exp035 = await expediente("EXP-035", "Pensión alimenticia", "Familiar", maria.id, abogado1);
  const exp018 = await expediente("EXP-018", "Despido injustificado", "Laboral", roberto.id, abogado2);
  const exp027 = await expediente("EXP-027", "Sucesión testamentaria", "Civil", laura.id, abogado2);
  const exp009 = await expediente("EXP-009", "Arrendamiento", "Civil", laura.id, abogado2, "CERRADO");
  const exp040 = await expediente("EXP-040", "Contrato de suministro", "Mercantil", alfa.id, adminId);

  // El abogadoId de cada registro se copia SIEMPRE del expediente.
  const own = (e: { id: string; abogadoId: string }) => ({ expedienteId: e.id, abogadoId: e.abogadoId, despachoId: d });

  await db.plazo.createMany({
    data: [
      { titulo: "Audiencia de alimentos", fechaVencimiento: day(0), ...own(exp035) },
      { titulo: "Revisar documentación y fecha límite", fechaVencimiento: day(2), ...own(exp024) },
      { titulo: "Preparar escrito pendiente de revisión", fechaVencimiento: day(5), estado: "EN_PROCESO", ...own(exp031) },
      { titulo: "Contestación de demanda", fechaVencimiento: day(1), ...own(exp018) },
      { titulo: "Presentar inventario de bienes", fechaVencimiento: day(10), ...own(exp027) },
      { titulo: "Revisión final del contrato", fechaVencimiento: day(6), ...own(exp040) },
      { titulo: "Ofrecimiento de pruebas", fechaVencimiento: day(-3), estado: "CUMPLIDO", ...own(exp018) },
    ],
  });

  await db.documento.createMany({
    data: [
      { nombre: "Convenio de divorcio", estado: "PENDIENTE_REVISION", ...own(exp024) },
      { nombre: "Demanda inicial", estado: "APROBADO", ...own(exp024) },
      { nombre: "Contestación de demanda", estado: "PENDIENTE_REVISION", ...own(exp018) },
      { nombre: "Escrito de alegatos", estado: "BORRADOR", ...own(exp031) },
      { nombre: "Contrato de suministro v2", estado: "BORRADOR", ...own(exp040) },
    ],
  });

  await db.tarea.createMany({
    data: [
      { titulo: "Llamar a la clienta para firma", fechaLimite: day(1), ...own(exp024) },
      { titulo: "Solicitar copias certificadas", fechaLimite: day(3), estado: "EN_PROCESO", ...own(exp031) },
      { titulo: "Preparar testigos", fechaLimite: day(4), ...own(exp035) },
      { titulo: "Revisar finiquito", fechaLimite: day(2), ...own(exp018) },
      { titulo: "Integrar acta de defunción", ...own(exp027) },
      { titulo: "Enviar propuesta de cláusulas", fechaLimite: day(5), ...own(exp040) },
      { titulo: "Archivar expediente", estado: "COMPLETADA", ...own(exp009) },
    ],
  });

  await db.cobro.createMany({
    data: [
      { concepto: "Honorarios iniciales", monto: 8000, clienteId: maria.id, fechaVencimiento: day(7), ...own(exp024) },
      { concepto: "Iguala mensual", monto: 4000, estado: "VENCIDO", clienteId: constructora.id, fechaVencimiento: day(-5), ...own(exp031) },
      { concepto: "Anticipo", monto: 6000, estado: "PAGADO", clienteId: maria.id, ...own(exp035) },
      { concepto: "Honorarios por juicio laboral", monto: 10000, clienteId: roberto.id, fechaVencimiento: day(10), ...own(exp018) },
      { concepto: "Revisión de contrato", monto: 2500, clienteId: alfa.id, fechaVencimiento: day(3), ...own(exp040) },
    ],
  });

  await db.consulta.createMany({
    data: [
      { asunto: "Estado de mi divorcio", mensaje: "¿Ya hay fecha para la firma del convenio?", clienteId: maria.id, abogadoId: abogado1, despachoId: d, createdAt: ago(0, 9) },
      { asunto: "Duda sobre liquidación", mensaje: "¿Cuánto tiempo tarda el juicio laboral?", clienteId: roberto.id, abogadoId: abogado2, despachoId: d, createdAt: ago(1) },
      { asunto: "Factura del mes pasado", mensaje: "Gracias, recibimos la factura.", respondida: true, clienteId: constructora.id, abogadoId: abogado1, despachoId: d, createdAt: ago(4) },
    ],
  });

  await db.actividad.createMany({
    data: [
      { tipo: "DOCUMENTO_RECIBIDO", descripcion: "Nuevo documento recibido: identificación de la clienta", createdAt: ago(0), ...own(exp024) },
      { tipo: "PAGO_REGISTRADO", descripcion: "Pago registrado: anticipo de $6,000 MXN", createdAt: ago(1), ...own(exp035) },
      { tipo: "TAREA_ASIGNADA", descripcion: "Tarea asignada para revisión: solicitar copias certificadas", createdAt: ago(2), ...own(exp031) },
      { tipo: "PLAZO_CREADO", descripcion: "Plazo creado: contestación de demanda", createdAt: ago(1), ...own(exp018) },
    ],
  });

  return { exp018 };
}
