import { formatMXN } from "@/lib/plans";
import type { DashboardData } from "@/lib/dashboard/types";
import { Panel } from "./Panel";
import { PriorityList } from "./PriorityList";
import { StatCard } from "./StatCard";

type AdminData = Extract<DashboardData, { role: "ADMIN" }>;

export function AdminDashboard({ data }: { data: AdminData }) {
  const { stats } = data;
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        <StatCard label="Expedientes activos" value={stats.expedientesActivos} href="/dashboard/expedientes" />
        <StatCard label="Tareas pendientes" value={stats.tareasPendientes} href="/dashboard/tareas" />
        <StatCard label="Plazos próximos" value={stats.plazosProximos} href="/dashboard/plazos" />
        <StatCard label="Por cobrar" value={formatMXN(stats.porCobrar)} href="/dashboard/finanzas" />
      </div>

      <Panel title="Prioridades de hoy" icon>
        <PriorityList items={data.prioridades} />
      </Panel>
    </div>
  );
}
