"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavItem } from "./nav";
import { Sidebar } from "./Sidebar";
import { Topbar, type TopbarProps } from "./Topbar";

/** Parte interactiva del layout: estado del menú móvil compartido por Sidebar y Topbar. */
export function DashboardShell({
  items,
  despachoNombre,
  topbar,
  children,
}: {
  items: NavItem[];
  despachoNombre: string;
  topbar: TopbarProps;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Cierra el cajón al navegar.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="min-h-screen bg-pastel-100 text-slate-800 [color-scheme:light]">
      <div className="mx-auto flex max-w-[1400px] gap-6 p-4 sm:p-6">
        <Sidebar items={items} despachoNombre={despachoNombre} open={open} onClose={() => setOpen(false)} />
        <div className="min-w-0 flex-1">
          <Topbar {...topbar} onMenu={() => setOpen(true)} />
          <main className="mt-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
