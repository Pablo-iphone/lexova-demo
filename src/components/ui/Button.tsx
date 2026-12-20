import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost" | "panel" | "panelGhost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-gold-400 text-navy-950 shadow-lg shadow-gold-500/20 hover:bg-gold-300",
  secondary: "border border-celeste-300/40 text-celeste-200 hover:border-celeste-300 hover:bg-celeste-300/10",
  ghost: "text-slate-300 hover:text-white",
  // Variantes para el panel claro
  panel: "bg-marino-800 text-white hover:bg-marino-700",
  panelGhost: "text-slate-600 hover:bg-pastel-100 hover:text-slate-900",
};

export function buttonClass(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, className)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}
