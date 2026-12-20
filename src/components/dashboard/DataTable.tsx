import { EmptyState } from "./Panel";

export interface Column<T> {
  header: string;
  cell: (row: T) => React.ReactNode;
  className?: string;
}

/** Tabla simple para las páginas de listado (en móvil se desplaza horizontalmente). */
export function DataTable<T extends { id: string }>({
  rows,
  columns,
  empty,
}: {
  rows: T[];
  columns: Column<T>[];
  empty: string;
}) {
  if (rows.length === 0) return <EmptyState>{empty}</EmptyState>;
  return (
    <div className="overflow-x-auto rounded-3xl bg-white shadow-sm ring-1 ring-pastel-200">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-pastel-50 text-xs tracking-wide text-slate-500 uppercase">
          <tr>
            {columns.map((col) => (
              <th key={col.header} scope="col" className={`px-5 py-3 font-semibold ${col.className ?? ""}`}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-pastel-100">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-pastel-50/60">
              {columns.map((col) => (
                <td key={col.header} className={`px-5 py-3.5 text-slate-700 ${col.className ?? ""}`}>
                  {col.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
