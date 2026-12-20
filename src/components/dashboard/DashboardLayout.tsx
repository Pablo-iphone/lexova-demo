import { greeting } from "@/lib/dates";
import type { CurrentUser } from "@/lib/session";
import { DashboardShell } from "./DashboardShell";
import { navForRole } from "./nav";

function iniciales(nombre: string): string {
  const palabras = nombre
    .replace(/^(lic|licda|dr|dra|mtro|mtra)\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean);
  return ((palabras[0]?.[0] ?? "") + (palabras[1]?.[0] ?? "")).toUpperCase() || "?";
}

/**
 * Layout común de TODAS las páginas del panel. Recibe el usuario ya validado
 * (src/app/dashboard/layout.tsx) y arma el menú según su rol.
 */
export function DashboardLayout({ user, children }: { user: CurrentUser; children: React.ReactNode }) {
  const nombre = user.name ?? user.email.split("@")[0];

  return (
    <DashboardShell
      items={navForRole(user.role)}
      despachoNombre={user.despacho.nombre}
      topbar={{
        saludo: greeting(user.despacho.zonaHoraria),
        nombre,
        subtitulo:
          user.role === "ADMIN" ? "Aquí tienes el resumen de tu despacho" : "Aquí tienes el resumen de tus asuntos",
        iniciales: iniciales(nombre),
        email: user.email,
      }}
    >
      {children}
    </DashboardShell>
  );
}
