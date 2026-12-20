import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5" aria-label="Lexova, ir al inicio">
      <span className="grid size-9 place-items-center rounded-lg border border-gold-400/40 bg-linear-to-br from-navy-700 to-navy-900">
        <svg viewBox="0 0 24 24" className="size-5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0L5 7Zm14 0-3 6a3 3 0 0 0 6 0l-3-6Z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="font-serif text-2xl font-semibold tracking-tight text-white">Lexova</span>
    </Link>
  );
}
