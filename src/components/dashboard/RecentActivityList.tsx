import Link from "next/link";
import type { ActivityItemData } from "@/lib/dashboard/types";
import { EmptyState } from "./Panel";

export function RecentActivityList({ items }: { items: ActivityItemData[] }) {
  if (items.length === 0) return <EmptyState>Aún no hay actividad en tus expedientes.</EmptyState>;
  return (
    <ul className="space-y-2.5">
      {items.map((item) => {
        const text = (
          <>
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-pastel-500" />
            <span className="flex-1 text-sm text-slate-600">{item.descripcion}</span>
            <span className="shrink-0 text-xs text-slate-400">{item.cuando}</span>
          </>
        );
        return (
          <li key={item.id}>
            {item.href ? (
              <Link href={item.href} className="-mx-2 flex gap-3 rounded-lg px-2 py-1 hover:bg-pastel-50">
                {text}
              </Link>
            ) : (
              <div className="flex gap-3 py-1">{text}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
