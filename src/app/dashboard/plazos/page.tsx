import type { Metadata } from "next";
import Link from "next/link";
import { DataTable, type Column } from "@/components/dashboard/DataTable";
import { PageHeader } from "@/components/dashboard/Panel";
import { navLabel } from "@/components/dashboard/nav";
import { formatShortDate, relativeDay } from "@/lib/dates";
import { ESTADO_PLAZO } from "@/lib/dashboard/labels";
import { getScope, requireUser } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Plazos" };

export default async function PlazosPage() {
  const user = await requireUser();
  const tz = user.despacho.zonaHoraria;
  const isAdmin = user.role === "ADMIN";

  const plazos = await prisma.plazo.findMany({
    where: { ...getScope(user), estado: { not: "CUMPLIDO" } },
    include: { expediente: { select: { numero: true } }, abogado: { select: { name: true, email: true } } },
    orderBy: { fechaVencimiento: "asc" },
  });

  type Row = (typeof plazos)[number];
  const columns: Column<Row>[] = [
    { header: "Vence", cell: (p) => `${formatShortDate(p.fechaVencimiento, tz)} (${relativeDay(p.fechaVencimiento, tz)})` },
    { header: "Plazo", cell: (p) => p.titulo },
    {
      header: "Expediente",
      cell: (p) => (
        <Link href={`/dashboard/expedientes/${p.expedienteId}`} className="font-semibold text-marino-800 hover:underline">
          {p.expediente.numero}
        </Link>
      ),
    },
    ...(isAdmin ? [{ header: "Abogado", cell: (p: Row) => p.abogado.name ?? p.abogado.email }] : []),
    { header: "Estado", cell: (p) => ESTADO_PLAZO[p.estado] },
  ];

  return (
    <>
      <PageHeader title={navLabel(user.role, "/dashboard/plazos")} description="Plazos pendientes, del más próximo al más lejano." />
      <DataTable rows={plazos} columns={columns} empty="No hay plazos pendientes." />
    </>
  );
}
