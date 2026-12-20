/**
 * Datos de ejemplo 100 % ficticios para la base demo:  npm run db:demo
 * (aplica las migraciones y después ejecuta este seed).
 *
 * Crea dos despachos para probar roles y aislamiento:
 *  - "López & Asociados" (Profesional): 1 ADMIN + 2 ABOGADOS, cada uno con su cartera.
 *  - "Bufete Morales" (Esencial): 1 ADMIN; sirve para comprobar que un despacho
 *    no ve nada del otro.
 *
 * Usuarios (todos con la contraseña de la variable SEED_PASSWORD, obligatoria):
 *   admin@lopez.test   → ADMIN   · Lic. Juan López
 *   pedro@lopez.test   → ABOGADO · Lic. Pedro Ramírez
 *   ana@lopez.test     → ABOGADO · Lic. Ana Torres
 *   sofia@morales.test → ADMIN   · Lic. Sofía Morales (otro despacho)
 *
 * Es idempotente: borra y vuelve a crear solo estos despachos de ejemplo.
 * Úsalo SOLO con la base de la demo, nunca con una base con datos reales.
 */
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client";
import { addDays, startOfDay } from "../src/lib/dates";
import { crearDatosDeEjemplo } from "../src/lib/sample-data";

const SEED_PASSWORD = process.env.SEED_PASSWORD;
const TZ = "America/Mexico_City";
const DEMO_DESPACHOS = ["López & Asociados", "Bufete Morales"];

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

const today = startOfDay(new Date(), TZ);
const day = (n: number) => new Date(addDays(today, n).getTime() + 12 * 60 * 60 * 1000);

async function main() {
  if (!SEED_PASSWORD || SEED_PASSWORD.length < 10) {
    throw new Error("Define SEED_PASSWORD (mínimo 10 caracteres) en .env antes de ejecutar el seed.");
  }

  await prisma.despacho.deleteMany({ where: { nombre: { in: DEMO_DESPACHOS } } });
  const passwordHash = await bcrypt.hash(SEED_PASSWORD, 12);

  /* ------------------------------ Despacho A ------------------------------ */
  const lopez = await prisma.despacho.create({
    data: { nombre: "López & Asociados", plan: "PROFESIONAL", zonaHoraria: TZ },
  });
  const d = lopez.id;

  const [juan, pedro, ana] = await Promise.all([
    prisma.user.create({ data: { email: "admin@lopez.test", name: "Lic. Juan López", role: "ADMIN", passwordHash, despachoId: d } }),
    prisma.user.create({ data: { email: "pedro@lopez.test", name: "Lic. Pedro Ramírez", role: "ABOGADO", passwordHash, despachoId: d } }),
    prisma.user.create({ data: { email: "ana@lopez.test", name: "Lic. Ana Torres", role: "ABOGADO", passwordHash, despachoId: d } }),
  ]);

  const { exp018 } = await crearDatosDeEjemplo(prisma, {
    despachoId: d,
    adminId: juan.id,
    abogadoIds: [pedro.id, ana.id],
    zonaHoraria: TZ,
  });

  /* ------------------------------ Despacho B ------------------------------ */
  const morales = await prisma.despacho.create({
    data: { nombre: "Bufete Morales", plan: "ESENCIAL", zonaHoraria: TZ },
  });
  const sofia = await prisma.user.create({
    data: { email: "sofia@morales.test", name: "Lic. Sofía Morales", role: "ADMIN", passwordHash, despachoId: morales.id },
  });
  const externo = await prisma.cliente.create({
    data: { nombre: "Cliente de otro despacho", despachoId: morales.id, abogadoId: sofia.id },
  });
  const exp001 = await prisma.expediente.create({
    data: { numero: "EXP-001", titulo: "Amparo indirecto", materia: "Administrativo", clienteId: externo.id, despachoId: morales.id, abogadoId: sofia.id },
  });
  await prisma.plazo.create({
    data: { titulo: "Informe justificado", fechaVencimiento: day(1), expedienteId: exp001.id, abogadoId: sofia.id, despachoId: morales.id },
  });

  console.log("Seed listo:");
  console.log(`  ${lopez.nombre}: admin@lopez.test (ADMIN), pedro@lopez.test y ana@lopez.test (ABOGADO)`);
  console.log(`  ${morales.nombre}: sofia@morales.test (ADMIN)`);
  console.log(`  Expediente de Ana para probar accesos: /dashboard/expedientes/${exp018.id}`);
  console.log(`  Expediente de otro despacho:           /dashboard/expedientes/${exp001.id}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
