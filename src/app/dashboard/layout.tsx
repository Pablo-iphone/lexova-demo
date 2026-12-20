import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { requireUser } from "@/lib/permissions";

// src/proxy.ts ya exige sesión. Aquí se valida contra la BD que el usuario siga
// activo y que su despacho tenga la suscripción vigente (si no → /cuenta-inactiva).
export default async function Layout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return <DashboardLayout user={user}>{children}</DashboardLayout>;
}
