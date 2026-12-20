import type { Role } from "@/generated/prisma/client";

// Las URLs se comparten entre roles; cambia la etiqueta y el alcance de los
// datos (getScope). Rutas exclusivas: /ajustes (ADMIN) y /mensajes (ABOGADO).

export type NavIcon =
  | "home"
  | "users"
  | "folder"
  | "calendar"
  | "task"
  | "document"
  | "wallet"
  | "settings"
  | "chat";

export interface NavItem {
  href: string;
  label: string;
  icon: NavIcon;
}

const ADMIN_NAV: NavItem[] = [
  { href: "/dashboard", label: "Inicio", icon: "home" },
  { href: "/dashboard/clientes", label: "Clientes", icon: "users" },
  { href: "/dashboard/expedientes", label: "Expedientes", icon: "folder" },
  { href: "/dashboard/plazos", label: "Plazos", icon: "calendar" },
  { href: "/dashboard/tareas", label: "Tareas", icon: "task" },
  { href: "/dashboard/documentos", label: "Documentos", icon: "document" },
  { href: "/dashboard/finanzas", label: "Finanzas", icon: "wallet" },
  { href: "/dashboard/ajustes", label: "Ajustes", icon: "settings" },
];

const ABOGADO_NAV: NavItem[] = [
  { href: "/dashboard", label: "Inicio", icon: "home" },
  { href: "/dashboard/expedientes", label: "Mis expedientes", icon: "folder" },
  { href: "/dashboard/plazos", label: "Mis plazos", icon: "calendar" },
  { href: "/dashboard/tareas", label: "Mis tareas", icon: "task" },
  { href: "/dashboard/documentos", label: "Documentos", icon: "document" },
  { href: "/dashboard/finanzas", label: "Mis cobros", icon: "wallet" },
  { href: "/dashboard/clientes", label: "Mis clientes", icon: "users" },
  { href: "/dashboard/mensajes", label: "Mensajes", icon: "chat" },
];

export function navForRole(role: Role): NavItem[] {
  return role === "ADMIN" ? ADMIN_NAV : ABOGADO_NAV;
}

/** Etiqueta de una sección según el rol (p. ej. "Mis expedientes" vs "Expedientes"). */
export function navLabel(role: Role, href: string): string {
  return navForRole(role).find((item) => item.href === href)?.label ?? "";
}
