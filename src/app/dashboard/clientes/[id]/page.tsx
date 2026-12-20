import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { EmptyState, Panel } from "@/components/dashboard/Panel";
import { relativeDay } from "@/lib/dates";
import { ESTADO_EXPEDIENTE } from "@/lib/dashboard/labels";
import { getClienteForUser, requireUser } from "@/lib/permissions";

export const metadata: Metadata = { title: "Cliente" };

export default async function ClientePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;

  // Mismo patrón que expedientes: ajeno o inexistente → misma redirección.
  const cliente = await getClienteForUser(user, id);
  if (!cliente) redirect("/dashboard/clientes?acceso=denegado");

  const tz = user.despacho.zonaHoraria;

  return (
    <div className="space-y-6">
      <div>
        <Link href="/dashboard/clientes" className="text-sm text-marino-700 hover:underline">
          ← Volver a clientes
        </Link>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">{cliente.nombre}</h2>
        <p className="mt-1 text-sm text-slate-600">
          {[cliente.email, cliente.telefono].filter(Boolean).join(" · ") || "Sin datos de contacto"}
          {user.role === "ADMIN" && ` · Abogado: ${cliente.abogado.name ?? cliente.abogado.email}`}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Expedientes">
          {cliente.expedientes.length === 0 ? (
            <EmptyState>Sin expedientes.</EmptyState>
          ) : (
            <ul className="divide-y divide-pastel-200">
              {cliente.expedientes.map((e) => (
                <li key={e.id} className="flex justify-between gap-3 py-3 text-sm">
                  <Link href={`/dashboard/expedientes/${e.id}`} className="font-medium text-marino-800 hover:underline">
                    {e.numero} · {e.titulo}
                  </Link>
                  <span className="shrink-0 text-slate-500">{ESTADO_EXPEDIENTE[e.estado]}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Consultas">
          {cliente.consultas.length === 0 ? (
            <EmptyState>Sin consultas.</EmptyState>
          ) : (
            <ul className="divide-y divide-pastel-200">
              {cliente.consultas.map((c) => (
                <li key={c.id} className="py-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="font-medium text-slate-800">{c.asunto}</span>
                    <span className="shrink-0 text-slate-500">
                      {c.respondida ? "Respondida" : "Pendiente"} · {relativeDay(c.createdAt, tz)}
                    </span>
                  </div>
                  <p className="mt-1 text-slate-600">{c.mensaje}</p>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}
