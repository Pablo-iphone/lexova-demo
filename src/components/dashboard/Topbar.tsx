"use client";

import { BellIcon, MenuIcon } from "@/components/ui/Icons";
import { SignOutButton } from "@/components/auth/AccountButtons";

export interface TopbarProps {
  saludo: string; // "Buenos días" (calculado en el servidor con la zona del despacho)
  nombre: string;
  subtitulo: string;
  iniciales: string;
  email: string;
}

export function Topbar({ saludo, nombre, subtitulo, iniciales, email, onMenu }: TopbarProps & { onMenu: () => void }) {
  return (
    <header className="flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={onMenu}
          className="mt-0.5 rounded-lg p-1.5 text-marino-900 hover:bg-pastel-200 lg:hidden"
          aria-label="Abrir menú"
        >
          <MenuIcon />
        </button>
        <div>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
            {saludo}, {nombre}
          </h1>
          <p className="mt-0.5 text-sm text-slate-600">{subtitulo}</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          className="rounded-full p-2 text-slate-600 hover:bg-pastel-200 hover:text-slate-900"
          aria-label="Notificaciones"
          title="Notificaciones (próximamente)"
        >
          <BellIcon className="size-5" />
        </button>
        <details className="relative">
          <summary
            className="grid size-10 cursor-pointer list-none place-items-center rounded-full bg-white text-sm font-bold text-marino-800 shadow-sm ring-1 ring-pastel-300"
            aria-label="Menú de la cuenta"
          >
            {iniciales}
          </summary>
          <div className="absolute right-0 z-30 mt-2 w-56 rounded-xl bg-white p-2 shadow-lg ring-1 ring-pastel-200">
            <p className="truncate px-3 py-2 text-xs text-slate-500">{email}</p>
            <SignOutButton variant="panelGhost" className="w-full justify-start" />
          </div>
        </details>
      </div>
    </header>
  );
}
