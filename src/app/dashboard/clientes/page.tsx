import type { Metadata } from "next";
import Link from "next/link";
import { DataTable, type Column } from "@/components/dashboard/DataTable";
import { Notice, PageHeader } from "@/components/dashboard/Panel";
import { navLabel } from "@/components/dashboard/nav";
import { getScope, requireUser } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Clientes" };

export default async function ClientesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const isAdmin = user.role === "ADMIN";

  const clientes = await prisma.cliente.findMany({
    where: getScope(user),
    include: {
      abogado: { select: { name: true, email: true } },
      _count: { select: { expedientes: { where: getScope(user) } } },
    },
    orderBy: { nombre: "asc" },
  });

  type Row = (typeof clientes)[number];
  const columns: Column<Row>[] = [
    {
      header: "Cliente",
      cell: (c) => (
        <Link href={`/dashboard/clientes/${c.id}`} className="font-semibold text-marino-800 hover:underline">
          {c.nombre}
        </Link>
      ),
    },
    { header: "Correo", cell: (c) => c.email ?? "—" },
    { header: "Teléfono", cell: (c) => c.telefono ?? "—" },
    ...(isAdmin ? [{ header: "Abogado", cell: (c: Row) => c.abogado.name ?? c.abogado.email }] : []),
    { header: "Expedientes", cell: (c) => c._count.expedientes },
  ];

  return (
    <>
      {params.acceso === "denegado" && <Notice>No tienes acceso a ese cliente o no existe.</Notice>}
      <PageHeader
        title={navLabel(user.role, "/dashboard/clientes")}
        description={isAdmin ? "Todos los clientes del despacho." : "Los clientes que atiendes."}
      />
      <DataTable rows={clientes} columns={columns} empty="Aún no hay clientes." />
    </>
  );
}
