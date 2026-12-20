import { AlertIcon } from "@/components/ui/Icons";

/** Tarjeta blanca con título para las secciones de listas del panel. */
export function Panel({
  title,
  icon = false,
  action,
  children,
}: {
  title: string;
  icon?: boolean;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-pastel-200 sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-marino-900">
          {icon && <AlertIcon className="size-5 text-orange-500" />}
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function EmptyState({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl bg-pastel-50 px-4 py-6 text-center text-sm text-slate-500">{children}</p>;
}

/** Encabezado de las páginas internas del panel. */
export function PageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-semibold text-marino-900">{title}</h2>
      {description && <p className="mt-1 text-sm text-slate-600">{description}</p>}
    </div>
  );
}

export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="mb-5 rounded-2xl bg-orange-50 px-4 py-3 text-sm text-orange-800 ring-1 ring-orange-200">
      {children}
    </p>
  );
}
