import type { Metadata } from "next";
import Link from "next/link";
import { DataTable, type Column } from "@/components/dashboard/DataTable";
import { PageHeader } from "@/components/dashboard/Panel";
import { navLabel } from "@/components/dashboard/nav";
import { formatShortDate } from "@/lib/dates";
import { ESTADO_TAREA } from "@/lib/dashboard/labels";
import { getScope, requireUser } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Tareas" };

export default async function TareasPage() {
  const user = await requireUser();
  const tz = user.despacho.zonaHoraria;
  const isAdmin = user.role === "ADMIN";

  const tareas = await prisma.tarea.findMany({
    where: { ...getScope(user), estado: { in: ["PENDIENTE", "EN_PROCESO"] } },
    include: { expediente: { select: { numero: true } }, abogado: { select: { name: true, email: true } } },
    orderBy: [{ fechaLimite: "asc" }, { createdAt: "asc" }],
  });

  type Row = (typeof tareas)[number];
  const columns: Column<Row>[] = [
    { header: "Tarea", cell: (t) => t.titulo },
    {
      header: "Expediente",
      cell: (t) =>
        t.expedienteId && t.expediente ? (
          <Link href={`/dashboard/expedientes/${t.expedienteId}`} className="font-semibold text-marino-800 hover:underline">
            {t.expediente.numero}
          </Link>
        ) : (
          "—"
        ),
    },
    ...(isAdmin ? [{ header: "Abogado", cell: (t: Row) => t.abogado.name ?? t.abogado.email }] : []),
    { header: "Fecha límite", cell: (t) => (t.fechaLimite ? formatShortDate(t.fechaLimite, tz) : "—") },
    { header: "Estado", cell: (t) => ESTADO_TAREA[t.estado] },
  ];

  return (
    <>
      <PageHeader title={navLabel(user.role, "/dashboard/tareas")} description="Tareas pendientes y en proceso." />
      <DataTable rows={tareas} columns={columns} empty="No hay tareas pendientes." />
    </>
  );
}
