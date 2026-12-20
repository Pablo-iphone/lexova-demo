import Link from "next/link";

export function StatCard({ label, value, href }: { label: string; value: string | number; href?: string }) {
  const content = (
    <>
      <p className="text-2xl font-bold text-slate-900 sm:text-3xl">{value}</p>
      <p className="mt-2 text-sm text-slate-600">{label}</p>
    </>
  );

  const base = "block rounded-3xl bg-white p-5 shadow-sm ring-1 ring-pastel-200 sm:p-7";

  return href ? (
    <Link href={href} className={`${base} transition hover:-translate-y-0.5 hover:shadow-md hover:ring-pastel-300`}>
      {content}
    </Link>
  ) : (
    <div className={base}>{content}</div>
  );
}
