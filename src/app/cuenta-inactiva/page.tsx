import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/auth/AccountButtons";
import { AuthShell, Notice } from "@/components/auth/AuthShell";
import { ButtonLink } from "@/components/ui/Button";
import { canUseApp } from "@/lib/permissions";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Cuenta inactiva", robots: { index: false } };

export default async function InactiveAccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (canUseApp(user)) redirect("/dashboard");

  // Usuario dado de baja por el administrador de su despacho.
  if (!user.activo) {
    return (
      <AuthShell title="Tu usuario está desactivado" subtitle={`Despacho: ${user.despacho.nombre}`}>
        <Notice tone="info">
          El administrador de tu despacho desactivó tu acceso. Si crees que es un error, contáctalo.
        </Notice>
        <div className="mt-6 flex justify-center">
          <SignOutButton />
        </div>
      </AuthShell>
    );
  }

  // Despacho sin suscripción activa: el abogado no puede reactivarla.
  if (user.role !== "ADMIN") {
    return (
      <AuthShell title="Tu acceso está en pausa" subtitle={`Despacho: ${user.despacho.nombre}`}>
        <Notice tone="info">
          Tu despacho no tiene una suscripción activa. Contacta al administrador para reactivarla. Tus
          expedientes y documentos siguen guardados.
        </Notice>
        <div className="mt-6 flex justify-center">
          <SignOutButton />
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Tu acceso está en pausa"
      subtitle="La suscripción del despacho fue cancelada o no pudimos procesar el último pago."
    >
      <Notice tone="info">
        Los expedientes y documentos de tu despacho siguen guardados. Reactiva tu plan para que todo tu equipo
        vuelva a entrar.
      </Notice>

      <div className="mt-6 space-y-3">
        <ButtonLink href="/#precios" variant="secondary" className="w-full py-3">
          Contratar un plan de nuevo
        </ButtonLink>
      </div>

      <div className="mt-6 flex justify-center">
        <SignOutButton />
      </div>
    </AuthShell>
  );
}
