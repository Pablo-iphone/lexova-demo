import type { Metadata } from "next";
import Link from "next/link";
import { DataTable, type Column } from "@/components/dashboard/DataTable";
import { PageHeader } from "@/components/dashboard/Panel";
import { formatShortDate } from "@/lib/dates";
import { ESTADO_DOCUMENTO } from "@/lib/dashboard/labels";
import { getScope, requireUser } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Documentos" };

export default async function DocumentosPage() {
  const user = await requireUser();
  const tz = user.despacho.zonaHoraria;
  const isAdmin = user.role === "ADMIN";

  const documentos = await prisma.documento.findMany({
    where: getScope(user),
    include: { expediente: { select: { numero: true } }, abogado: { select: { name: true, email: true } } },
    orderBy: { createdAt: "desc" },
  });

  type Row = (typeof documentos)[number];
  const columns: Column<Row>[] = [
    { header: "Documento", cell: (d) => d.nombre },
    {
      header: "Expediente",
      cell: (d) => (
        <Link href={`/dashboard/expedientes/${d.expedienteId}`} className="font-semibold text-marino-800 hover:underline">
          {d.expediente.numero}
        </Link>
      ),
    },
    ...(isAdmin ? [{ header: "Abogado", cell: (d: Row) => d.abogado.name ?? d.abogado.email }] : []),
    { header: "Creado", cell: (d) => formatShortDate(d.createdAt, tz) },
    { header: "Estado", cell: (d) => ESTADO_DOCUMENTO[d.estado] },
  ];

  return (
    <>
      <PageHeader
        title="Documentos"
        description={isAdmin ? "Documentos de todo el despacho." : "Documentos de tus expedientes."}
      />
      <DataTable rows={documentos} columns={columns} empty="Aún no hay documentos." />
    </>
  );
}
