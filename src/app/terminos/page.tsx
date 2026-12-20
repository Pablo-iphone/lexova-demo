import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Aviso de versión demo",
  description: "Lexova demo: proyecto demostrativo de portafolio, sin cobros. No subas datos reales.",
  robots: { index: false },
};

const AVISO = [
  "Lexova demo es un proyecto demostrativo publicado como parte de un portafolio profesional. No es un servicio comercial ni sustituye a un software en producción.",
  "No hay cobros: no se solicita ni se guarda ningún método de pago. Los precios que aparecen en el sitio son ilustrativos.",
  "No subas datos reales ni confidenciales (de clientes, expedientes, personas o empresas). Usa solo información inventada.",
  "Los datos de la demo, incluidas las cuentas, se pueden borrar en cualquier momento y sin previo aviso.",
  "El software se ofrece «tal cual», sin garantías de disponibilidad, seguridad o conservación de la información.",
];

const PENDIENTES = [
  { id: "privacidad", titulo: "Aviso de privacidad", marcador: "[Pendiente: Política de privacidad]" },
  { id: "terminos-comerciales", titulo: "Términos y condiciones", marcador: "[Pendiente: Términos de uso comerciales]" },
  { id: "cookies", titulo: "Política de cookies", marcador: "[Pendiente: Política de cookies]" },
];

export default function TerminosPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24">
        <Container className="max-w-3xl">
          <p className="text-sm font-semibold tracking-wide text-gold-300 uppercase">Proyecto demostrativo</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-white">Aviso de versión demo</h1>
          <p className="mt-4 text-slate-300">
            Al crear una cuenta en esta demo aceptas lo siguiente:
          </p>

          <ul className="mt-8 space-y-4">
            {AVISO.map((texto) => (
              <li
                key={texto}
                className="rounded-xl border border-white/10 bg-navy-900/60 px-5 py-4 leading-relaxed text-slate-200"
              >
                {texto}
              </li>
            ))}
          </ul>

          <h2 className="mt-16 font-serif text-2xl text-white">Documentos legales formales</h2>
          <p className="mt-3 text-sm text-slate-400">
            Se redactarán antes de que Lexova se ofrezca como servicio comercial.
          </p>
          <div className="mt-6 space-y-4">
            {PENDIENTES.map((p) => (
              <section
                key={p.id}
                id={p.id}
                className="scroll-mt-28 rounded-xl border border-dashed border-white/15 px-5 py-4"
              >
                <h3 className="font-semibold text-white">{p.titulo}</h3>
                <p className="mt-1 font-mono text-sm text-gold-300">{p.marcador}</p>
              </section>
            ))}
          </div>

          <p className="mt-12 text-sm text-slate-400">
            <Link href="/registro" className="font-medium text-gold-300 hover:text-gold-400">
              Crear cuenta demo
            </Link>{" "}
            ·{" "}
            <Link href="/" className="hover:text-white">
              Volver al inicio
            </Link>
          </p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
