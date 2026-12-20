import type { Metadata } from "next";
import { DataTable, type Column } from "@/components/dashboard/DataTable";
import { PageHeader } from "@/components/dashboard/Panel";
import { StatCard } from "@/components/dashboard/StatCard";
import { navLabel } from "@/components/dashboard/nav";
import { formatShortDate } from "@/lib/dates";
import { ESTADO_COBRO } from "@/lib/dashboard/labels";
import { getScope, requireUser } from "@/lib/permissions";
import { formatMXN } from "@/lib/plans";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Finanzas" };

export default async function FinanzasPage() {
  const user = await requireUser();
  const tz = user.despacho.zonaHoraria;
  const isAdmin = user.role === "ADMIN";
  const scope = getScope(user);

  const [cobros, porCobrar, cobrado] = await Promise.all([
    prisma.cobro.findMany({
      where: scope,
      include: { cliente: { select: { nombre: true } }, abogado: { select: { name: true, email: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.cobro.aggregate({ where: { ...scope, estado: { in: ["PENDIENTE", "VENCIDO"] } }, _sum: { monto: true } }),
    prisma.cobro.aggregate({ where: { ...scope, estado: "PAGADO" }, _sum: { monto: true } }),
  ]);

  type Row = (typeof cobros)[number];
  const columns: Column<Row>[] = [
    { header: "Concepto", cell: (c) => c.concepto },
    { header: "Cliente", cell: (c) => c.cliente.nombre },
    ...(isAdmin ? [{ header: "Abogado", cell: (c: Row) => c.abogado.name ?? c.abogado.email }] : []),
    { header: "Vence", cell: (c) => (c.fechaVencimiento ? formatShortDate(c.fechaVencimiento, tz) : "—") },
    { header: "Monto", cell: (c) => formatMXN(c.monto.toNumber()), className: "text-right" },
    { header: "Estado", cell: (c) => ESTADO_COBRO[c.estado] },
  ];

  return (
    <>
      <PageHeader
        title={navLabel(user.role, "/dashboard/finanzas")}
        description={isAdmin ? "Cobranza de todo el despacho." : "Tus honorarios y cobros."}
      />
      <div className="mb-6 grid grid-cols-2 gap-4 sm:gap-6">
        <StatCard label="Por cobrar" value={formatMXN(porCobrar._sum.monto?.toNumber() ?? 0)} />
        <StatCard label="Cobrado" value={formatMXN(cobrado._sum.monto?.toNumber() ?? 0)} />
      </div>
      <DataTable rows={cobros} columns={columns} empty="Aún no hay cobros registrados." />
    </>
  );
}
