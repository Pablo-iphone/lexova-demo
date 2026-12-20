import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { EmptyState, Panel } from "@/components/dashboard/Panel";
import { formatShortDate } from "@/lib/dates";
import { ESTADO_DOCUMENTO, ESTADO_EXPEDIENTE, ESTADO_PLAZO, ESTADO_TAREA } from "@/lib/dashboard/labels";
import { getExpedienteForUser, requireUser } from "@/lib/permissions";

export const metadata: Metadata = { title: "Expediente" };

export default async function ExpedientePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;

  // Busca con el scope del usuario: si es de otro abogado u otro despacho,
  // devuelve null exactamente igual que si no existiera.
  const expediente = await getExpedienteForUser(user, id);
  if (!expediente) redirect("/dashboard/expedientes?acceso=denegado");

  const tz = user.despacho.zonaHoraria;

  return (
    <div className="space-y-6">
      <div>
        <Link href="/dashboard/expedientes" className="text-sm text-marino-700 hover:underline">
          ← Volver a expedientes
        </Link>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">
          {expediente.numero} · {expediente.titulo}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Cliente:{" "}
          <Link href={`/dashboard/clientes/${expediente.clienteId}`} className="font-medium text-marino-800 hover:underline">
            {expediente.cliente.nombre}
          </Link>
          {" · "}
          {expediente.materia ?? "Sin materia"} · {ESTADO_EXPEDIENTE[expediente.estado]}
          {user.role === "ADMIN" && ` · Abogado: ${expediente.abogado.name ?? expediente.abogado.email}`}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Plazos">
          {expediente.plazos.length === 0 ? (
            <EmptyState>Sin plazos registrados.</EmptyState>
          ) : (
            <ul className="divide-y divide-pastel-200">
              {expediente.plazos.map((p) => (
                <li key={p.id} className="flex justify-between gap-3 py-3 text-sm">
                  <span className="text-slate-700">{p.titulo}</span>
                  <span className="shrink-0 text-slate-500">
                    {formatShortDate(p.fechaVencimiento, tz)} · {ESTADO_PLAZO[p.estado]}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Documentos">
          {expediente.documentos.length === 0 ? (
            <EmptyState>Sin documentos.</EmptyState>
          ) : (
            <ul className="divide-y divide-pastel-200">
              {expediente.documentos.map((d) => (
                <li key={d.id} className="flex justify-between gap-3 py-3 text-sm">
                  <span className="text-slate-700">{d.nombre}</span>
                  <span className="shrink-0 text-slate-500">{ESTADO_DOCUMENTO[d.estado]}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Tareas">
          {expediente.tareas.length === 0 ? (
            <EmptyState>Sin tareas.</EmptyState>
          ) : (
            <ul className="divide-y divide-pastel-200">
              {expediente.tareas.map((t) => (
                <li key={t.id} className="flex justify-between gap-3 py-3 text-sm">
                  <span className="text-slate-700">{t.titulo}</span>
                  <span className="shrink-0 text-slate-500">{ESTADO_TAREA[t.estado]}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}
