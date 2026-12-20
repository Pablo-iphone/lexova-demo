import Link from "next/link";
import { CalendarIcon, ChatIcon, SparkleDocIcon } from "@/components/ui/Icons";
import type { PriorityItemData, PriorityType } from "@/lib/dashboard/types";
import { EmptyState } from "./Panel";

const TYPE_STYLE: Record<PriorityType, { icon: typeof CalendarIcon; color: string }> = {
  vencimiento: { icon: CalendarIcon, color: "text-orange-500" },
  documento: { icon: SparkleDocIcon, color: "text-marino-700" },
  consulta: { icon: ChatIcon, color: "text-teal-600" },
};

export function PriorityItem({ item }: { item: PriorityItemData }) {
  const { icon: Icon, color } = TYPE_STYLE[item.type];
  return (
    <li>
      <Link href={item.href} className="-mx-3 flex gap-3 rounded-xl px-3 py-4 transition hover:bg-pastel-50">
        <Icon className={`mt-0.5 size-5 shrink-0 ${color}`} />
        <div className="min-w-0">
          <p className="font-semibold text-slate-900">{item.title}</p>
          <p className="mt-0.5 text-sm text-slate-500">{item.detail}</p>
        </div>
      </Link>
    </li>
  );
}

export function PriorityList({ items }: { items: PriorityItemData[] }) {
  if (items.length === 0) return <EmptyState>No hay prioridades pendientes para hoy.</EmptyState>;
  return (
    <ul className="divide-y divide-pastel-200">
      {items.map((item) => (
        <PriorityItem key={`${item.type}-${item.id}`} item={item} />
      ))}
    </ul>
  );
}
