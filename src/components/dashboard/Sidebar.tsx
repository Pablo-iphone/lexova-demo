"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarIcon,
  ChatIcon,
  CloseIcon,
  FolderIcon,
  HomeIcon,
  SettingsIcon,
  SparkleDocIcon,
  TaskIcon,
  UsersIcon,
  WalletIcon,
} from "@/components/ui/Icons";
import type { NavIcon, NavItem } from "./nav";

const ICONS: Record<NavIcon, (p: { className?: string }) => React.ReactNode> = {
  home: HomeIcon,
  users: UsersIcon,
  folder: FolderIcon,
  calendar: CalendarIcon,
  task: TaskIcon,
  document: SparkleDocIcon,
  wallet: WalletIcon,
  settings: SettingsIcon,
  chat: ChatIcon,
};

function isActive(pathname: string, href: string) {
  return href === "/dashboard" ? pathname === "/dashboard" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar({
  items,
  despachoNombre,
  open,
  onClose,
}: {
  items: NavItem[];
  despachoNombre: string;
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  const menu = (
    <nav aria-label="Menú del panel" className="flex h-full flex-col rounded-2xl bg-marino-900 p-4 text-white shadow-lg shadow-marino-900/20">
      <div className="flex items-center justify-between px-3 pt-1 pb-4">
        <p className="text-sm font-semibold tracking-widest text-pastel-200 uppercase">Menú</p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1 text-pastel-200 hover:bg-white/10 lg:hidden"
          aria-label="Cerrar menú"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>

      <ul className="space-y-1">
        {items.map((item) => {
          const Icon = ICONS[item.icon];
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                  active ? "bg-white text-marino-900 font-semibold" : "text-pastel-100 hover:bg-white/10"
                }`}
              >
                <Icon className="size-[18px] shrink-0" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="mt-auto truncate px-3 pt-6 text-xs text-pastel-300" title={despachoNombre}>
        {despachoNombre}
      </p>
    </nav>
  );

  return (
    <>
      {/* Escritorio: columna fija */}
      <aside className="sticky top-6 hidden h-[calc(100vh-3rem)] w-60 shrink-0 lg:block">{menu}</aside>

      {/* Móvil: cajón lateral */}
      <div className={`fixed inset-0 z-40 lg:hidden ${open ? "" : "pointer-events-none"}`} inert={!open}>
        <div
          className={`absolute inset-0 bg-slate-900/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={onClose}
        />
        <aside
          className={`absolute inset-y-0 left-0 w-72 max-w-[85vw] p-3 transition-transform ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {menu}
        </aside>
      </div>
    </>
  );
}
