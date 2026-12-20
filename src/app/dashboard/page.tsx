import type { Metadata } from "next";
import { AbogadoDashboard } from "@/components/dashboard/AbogadoDashboard";
import { AdminDashboard } from "@/components/dashboard/AdminDashboard";
import { Notice } from "@/components/dashboard/Panel";
import { getDashboardDataForUser } from "@/lib/dashboard/getDashboardDataForUser";
import { requireUser } from "@/lib/permissions";

export const metadata: Metadata = { title: "Panel" };

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const [data, params] = await Promise.all([getDashboardDataForUser(user), searchParams]);

  return (
    <>
      {params.acceso === "denegado" && <Notice>No tienes acceso a esa sección.</Notice>}
      {data.isDemo && (
        <p className="mb-5 rounded-2xl bg-white/70 px-4 py-2 text-xs text-slate-500 ring-1 ring-pastel-200">
          Modo demostración (DASHBOARD_DEMO=true): los datos de este panel son de ejemplo.
        </p>
      )}
      {data.role === "ADMIN" ? <AdminDashboard data={data} /> : <AbogadoDashboard data={data} />}
    </>
  );
}
