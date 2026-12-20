import type { Metadata } from "next";
import Link from "next/link";
import { DataTable, type Column } from "@/components/dashboard/DataTable";
import { Notice, PageHeader } from "@/components/dashboard/Panel";
import { navLabel } from "@/components/dashboard/nav";
import { ESTADO_EXPEDIENTE } from "@/lib/dashboard/labels";
import { getScope, requireUser } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Expedientes" };

export default async function ExpedientesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const isAdmin = user.role === "ADMIN";

  const expedientes = await prisma.expediente.findMany({
    where: getScope(user), // ADMIN: todo el despacho · ABOGADO: solo los suyos
    include: { cliente: { select: { nombre: true } }, abogado: { select: { name: true, email: true } } },
    orderBy: { updatedAt: "desc" },
  });

  type Row = (typeof expedientes)[number];
  const columns: Column<Row>[] = [
    {
      header: "Expediente",
      cell: (e) => (
        <Link href={`/dashboard/expedientes/${e.id}`} className="font-semibold text-marino-800 hover:underline">
          {e.numero}
        </Link>
      ),
    },
    { header: "Asunto", cell: (e) => e.titulo },
    { header: "Cliente", cell: (e) => e.cliente.nombre },
    ...(isAdmin ? [{ header: "Abogado", cell: (e: Row) => e.abogado.name ?? e.abogado.email }] : []),
    { header: "Materia", cell: (e) => e.materia ?? "—" },
    { header: "Estado", cell: (e) => ESTADO_EXPEDIENTE[e.estado] },
  ];

  return (
    <>
      {params.acceso === "denegado" && (
        <Notice>No tienes acceso a ese expediente o no existe.</Notice>
      )}
      <PageHeader
        title={navLabel(user.role, "/dashboard/expedientes")}
        description={isAdmin ? "Todos los expedientes del despacho." : "Los expedientes que tienes asignados."}
      />
      <DataTable rows={expedientes} columns={columns} empty="Aún no hay expedientes." />
    </>
  );
}
