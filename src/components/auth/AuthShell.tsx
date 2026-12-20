import { Logo } from "@/components/ui/Logo";

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-celeste-400/10 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="flex justify-center">
          <Logo />
        </div>
        <div className="mt-8 rounded-2xl border border-white/10 bg-navy-900/80 p-8 shadow-2xl shadow-black/40 backdrop-blur">
          <h1 className="font-serif text-2xl text-white">{title}</h1>
          {subtitle && <p className="mt-2 text-sm leading-relaxed text-slate-400">{subtitle}</p>}
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </main>
  );
}

export const inputClass =
  "mt-1.5 block w-full rounded-lg border border-white/10 bg-navy-950/60 px-3.5 py-2.5 text-white placeholder:text-slate-500 focus:border-gold-400/60 focus:ring-2 focus:ring-gold-400/20 focus:outline-none";

export const labelClass = "block text-sm font-medium text-slate-300";

export function Notice({ tone = "info", children }: { tone?: "info" | "error" | "success"; children: React.ReactNode }) {
  const styles = {
    info: "border-celeste-300/30 bg-celeste-300/10 text-celeste-200",
    error: "border-red-400/30 bg-red-400/10 text-red-200",
    success: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  }[tone];
  return (
    <p role={tone === "error" ? "alert" : "status"} className={`rounded-lg border px-3.5 py-2.5 text-sm ${styles}`}>
      {children}
    </p>
  );
}
