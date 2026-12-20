"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";

const LINKS = [
  { href: "/#inicio", label: "Inicio" },
  { href: "/#soluciones", label: "Soluciones" },
  { href: "/#modulos", label: "Módulos" },
  { href: "/#precios", label: "Precios" },
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled || open ? "border-white/10 bg-navy-950/85 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Principal">
        <Logo />

        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm font-medium text-slate-300 transition hover:text-gold-300">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/login" className={buttonClass("ghost")}>
            Iniciar sesión
          </Link>
          <Link href="/registro" className={buttonClass("primary")}>
            Probar demo
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-200 lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {open && (
        <div id="menu-movil" className="border-t border-white/10 lg:hidden">
          <ul className="space-y-1 px-4 py-4">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base text-slate-200 hover:bg-white/5"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-3 px-4 pb-5">
            <Link href="/login" className={buttonClass("secondary")}>
              Iniciar sesión
            </Link>
            <Link href="/registro" onClick={() => setOpen(false)} className={buttonClass("primary")}>
              Probar demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
