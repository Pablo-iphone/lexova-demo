import Link from "next/link";
import { isDemoMode } from "@/lib/demo";

/** Aviso discreto, fijo en la esquina inferior, visible en todo el sitio en la versión demo. */
export function DemoBanner() {
  if (!isDemoMode()) return null;
  return (
    <Link
      href="/terminos"
      className="fixed right-3 bottom-3 z-[60] rounded-full border border-gold-400/40 bg-navy-950/90 px-3 py-1.5 text-xs font-medium text-gold-300 shadow-lg shadow-black/30 backdrop-blur transition hover:border-gold-300 hover:text-white"
    >
      Versión demo · proyecto de portafolio
    </Link>
  );
}
