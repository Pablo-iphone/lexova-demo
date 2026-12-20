import { formatMXN } from "@/lib/plans";
import type { DashboardData } from "@/lib/dashboard/types";
import { DeadlineList } from "./DeadlineList";
import { Panel } from "./Panel";
import { RecentActivityList } from "./RecentActivityList";
import { StatCard } from "./StatCard";

type AbogadoData = Extract<DashboardData, { role: "ABOGADO" }>;

export function AbogadoDashboard({ data }: { data: AbogadoData }) {
  const { stats } = data;
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        <StatCard label="Expedientes activos" value={stats.expedientesActivos} href="/dashboard/expedientes" />
        <StatCard label="Tareas pendientes" value={stats.tareasPendientes} href="/dashboard/tareas" />
        <StatCard label="Plazos próximos" value={stats.plazosProximos} href="/dashboard/plazos" />
        <StatCard label="Por cobrar" value={formatMXN(stats.porCobrar)} href="/dashboard/finanzas" />
      </div>

      <Panel title="Mis próximos vencimientos" icon>
        <DeadlineList items={data.vencimientos} />
      </Panel>

      <Panel title="Actividad reciente">
        <RecentActivityList items={data.actividad} />
      </Panel>
    </div>
  );
}
