import type { Metadata } from "next";
import { ConfirmSubmit } from "@/components/dashboard/ConfirmSubmit";
import { DataTable, type Column } from "@/components/dashboard/DataTable";
import { InviteForm } from "@/components/dashboard/InviteForm";
import { Notice, PageHeader, Panel } from "@/components/dashboard/Panel";
import { ROL } from "@/lib/dashboard/labels";
import { requireRole } from "@/lib/permissions";
import { PLAN_LABEL } from "@/lib/plans";
import { prisma } from "@/lib/prisma";
import { seatLimit, seatLimitMessage } from "@/lib/team";
import { cambiarEstadoAbogado, reenviarInvitacion } from "./actions";

export const metadata: Metadata = { title: "Ajustes" };

const AVISOS: Record<string, { tone: "ok" | "error"; text: string }> = {
  reenviada: { tone: "ok", text: "Invitación reenviada. El enlace anterior dejó de funcionar." },
  desactivado: { tone: "ok", text: "Abogado desactivado. Ya no puede entrar y su lugar quedó libre." },
  reactivado: { tone: "ok", text: "Abogado reactivado." },
  limite: { tone: "error", text: "No se puede reactivar: el plan ya tiene todos sus lugares ocupados." },
  "error-correo": { tone: "error", text: "No pudimos enviar el correo. Intenta de nuevo más tarde." },
  "no-encontrado": { tone: "error", text: "Ese usuario no existe en tu despacho." },
};

// Solo ADMIN: datos del despacho, suscripción y equipo.
export default async function AjustesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireRole("ADMIN");
  const { despacho } = user;
  const { aviso } = await searchParams;
  const notice = typeof aviso === "string" ? AVISOS[aviso] : undefined;

  const equipo = await prisma.user.findMany({
    where: { despachoId: despacho.id },
    orderBy: [{ role: "asc" }, { activo: "desc" }, { name: "asc" }],
  });

  const limit = seatLimit(despacho.plan);
  const activos = equipo.filter((u) => u.activo).length;
  const full = limit !== null && activos >= limit;
  const renovacion = despacho.currentPeriodEnd?.toLocaleDateString("es-MX", {
    dateStyle: "long",
    timeZone: despacho.zonaHoraria,
  });

  type Row = (typeof equipo)[number];
  const estado = (u: Row) =>
    !u.activo ? (
      <span className="rounded-md bg-slate-200 px-2 py-0.5 text-xs font-semibold text-slate-600">Desactivado</span>
    ) : !u.passwordHash ? (
      <span className="rounded-md bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-700">Invitación pendiente</span>
    ) : (
      <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">Activo</span>
    );

  const acciones = (u: Row) => {
    if (u.role !== "ABOGADO") return <span className="text-xs text-slate-400">—</span>;
    return (
      <div className="flex flex-wrap gap-1.5">
        {u.activo && !u.passwordHash && (
          <form action={reenviarInvitacion}>
            <input type="hidden" name="userId" value={u.id} />
            <ConfirmSubmit className="bg-pastel-100 text-marino-800 hover:bg-pastel-200">Reenviar invitación</ConfirmSubmit>
          </form>
        )}
        <form action={cambiarEstadoAbogado}>
          <input type="hidden" name="userId" value={u.id} />
          <input type="hidden" name="activar" value={u.activo ? "false" : "true"} />
          {u.activo ? (
            <ConfirmSubmit
              confirm={`¿Desactivar a ${u.name ?? u.email}? No podrá entrar a Lexova; sus expedientes se conservan.`}
              className="bg-red-50 text-red-700 hover:bg-red-100"
            >
              Desactivar
            </ConfirmSubmit>
          ) : (
            <ConfirmSubmit className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100">Reactivar</ConfirmSubmit>
          )}
        </form>
      </div>
    );
  };

  const columns: Column<Row>[] = [
    { header: "Nombre", cell: (u) => u.name ?? "—" },
    { header: "Correo", cell: (u) => u.email },
    { header: "Rol", cell: (u) => ROL[u.role] },
    { header: "Estado", cell: estado },
    { header: "Acciones", cell: acciones },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Ajustes" description={despacho.nombre} />

      {notice &&
        (notice.tone === "error" ? (
          <Notice>{notice.text}</Notice>
        ) : (
          <p role="status" className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800 ring-1 ring-emerald-200">
            {notice.text}
          </p>
        ))}

      <Panel title="Suscripción">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-slate-600">
            <p className="text-lg font-semibold text-slate-900">Plan {PLAN_LABEL[despacho.plan]}</p>
            <p>
              {limit ? `Hasta ${limit} abogados` : "Plan a la medida"}
              {renovacion ? ` · Se renueva el ${renovacion}` : ""}
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500">Versión demo: sin cobros</span>
        </div>
      </Panel>

      <Panel
        title="Invitar abogado"
        action={
          <span className="text-sm font-medium text-slate-600">
            {limit ? `${activos} de ${limit} abogados` : `${activos} abogados`}
          </span>
        }
      >
        {limit !== null && (
          <div className="mb-5 h-2 overflow-hidden rounded-full bg-pastel-100" aria-hidden="true">
            <div
              className={`h-full rounded-full ${full ? "bg-orange-500" : "bg-marino-700"}`}
              style={{ width: `${Math.min(100, (activos / limit) * 100)}%` }}
            />
          </div>
        )}
        <InviteForm disabled={full} disabledReason={full && limit ? seatLimitMessage(despacho.plan, limit) : undefined} />
      </Panel>

      <section>
        <h3 className="mb-1 text-lg font-semibold text-marino-900">Equipo</h3>
        <p className="mb-3 text-sm text-slate-600">
          Las invitaciones pendientes ocupan un lugar del plan. Desactivar a un abogado libera su lugar y conserva sus
          expedientes.
        </p>
        <DataTable rows={equipo} columns={columns} empty="Sin usuarios." />
      </section>
    </div>
  );
}
