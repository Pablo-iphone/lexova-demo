import Link from "next/link";
import type { DeadlineItemData, DeadlineStatus } from "@/lib/dashboard/types";
import { EmptyState } from "./Panel";

const STATUS: Record<DeadlineStatus, { label: string; className: string }> = {
  VENCE_HOY: { label: "Vence hoy", className: "bg-red-100 text-red-700" },
  PROXIMO: { label: "Próximo", className: "bg-orange-100 text-orange-700" },
  EN_PROCESO: { label: "En proceso", className: "bg-slate-200 text-slate-700" },
  PENDIENTE: { label: "Pendiente", className: "bg-pastel-100 text-marino-800" },
};

export function StatusBadge({ status }: { status: DeadlineStatus }) {
  const { label, className } = STATUS[status];
  return <span className={`inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${className}`}>{label}</span>;
}

export function DeadlineList({ items }: { items: DeadlineItemData[] }) {
  if (items.length === 0) return <EmptyState>No tienes vencimientos próximos.</EmptyState>;
  return (
    <ul className="divide-y divide-pastel-200">
      {items.map((item) => (
        <li key={item.id}>
          <Link href={item.href} className="-mx-3 block rounded-xl px-3 py-4 transition hover:bg-pastel-50">
            <div className="flex items-start justify-between gap-3">
              <p className="font-semibold text-marino-900">{item.expediente}</p>
              <span className="shrink-0 text-xs text-slate-500">{item.fecha}</span>
            </div>
            <p className="mt-0.5 text-sm text-slate-600">{item.descripcion}</p>
            <div className="mt-2">
              <StatusBadge status={item.status} />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
