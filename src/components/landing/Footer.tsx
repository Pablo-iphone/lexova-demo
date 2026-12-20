import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";


const COLUMNS = [
  {
    title: "Producto",
    links: [
      { href: "/#modulos", label: "Módulos" },
      { href: "/#precios", label: "Precios" },
      { href: "/#faq", label: "Preguntas frecuentes" },
      { href: "/registro", label: "Crear cuenta demo" },
      { href: "/login", label: "Iniciar sesión" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/terminos", label: "Aviso de versión demo" },
      { href: "/terminos#privacidad", label: "Aviso de privacidad" },
      { href: "/terminos#terminos-comerciales", label: "Términos y condiciones" },
    ],
  },
];

const REPO_URL = "https://github.com/Pablo-iphone/lexova-demo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-900/50">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            Software de gestión legal en español para despachos de 1 a 20 abogados.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-sm font-semibold text-white">{col.title}</h2>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 transition hover:text-gold-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="text-sm font-semibold text-white">Proyecto</h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Versión demo de un proyecto en desarrollo, publicada como parte de un portafolio. No es un servicio
            comercial.
          </p>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm text-celeste-300 transition hover:text-gold-300"
          >
            Ver código en GitHub
          </a>
        </div>
      </Container>

      <div className="border-t border-white/5">
        <Container className="flex flex-col gap-2 py-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Lexova. Todos los derechos reservados.</p>
          <p>Versión demo · sin cobros. Precios ilustrativos en MXN.</p>
        </Container>
      </div>
    </footer>
  );
}
