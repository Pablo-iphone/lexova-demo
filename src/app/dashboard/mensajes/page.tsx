import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, PageHeader, Panel } from "@/components/dashboard/Panel";
import { relativeDay } from "@/lib/dates";
import { getScope, requireRole } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Mensajes" };

// Solo ABOGADO: sus consultas de clientes. (El ADMIN las ve en "Prioridades de hoy".)
export default async function MensajesPage() {
  const user = await requireRole("ABOGADO");
  const tz = user.despacho.zonaHoraria;

  const consultas = await prisma.consulta.findMany({
    where: getScope(user),
    include: { cliente: { select: { nombre: true } } },
    orderBy: [{ respondida: "asc" }, { createdAt: "desc" }],
  });

  return (
    <>
      <PageHeader title="Mensajes" description="Consultas de tus clientes." />
      <Panel title={`${consultas.filter((c) => !c.respondida).length} sin responder`}>
        {consultas.length === 0 ? (
          <EmptyState>No tienes mensajes.</EmptyState>
        ) : (
          <ul className="divide-y divide-pastel-200">
            {consultas.map((c) => (
              <li key={c.id} className="py-4">
                <div className="flex justify-between gap-3">
                  <Link href={`/dashboard/clientes/${c.clienteId}`} className="font-semibold text-marino-900 hover:underline">
                    {c.cliente.nombre} · {c.asunto}
                  </Link>
                  <span className="shrink-0 text-xs text-slate-500">
                    {c.respondida ? "Respondida" : "Pendiente"} · {relativeDay(c.createdAt, tz)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{c.mensaje}</p>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  );
}
