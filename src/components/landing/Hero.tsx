import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { DashboardMockup } from "./DashboardMockup";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* Fondo: resplandores dorado y azul claro */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl lg:left-1/4" />
        <div className="absolute top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-celeste-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_75%)]" />
      </div>

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-celeste-300/25 bg-celeste-300/5 px-3.5 py-1.5 text-xs font-medium text-celeste-200">
            <span className="size-1.5 rounded-full bg-celeste-300" />
            Para despachos de 1 a 20 abogados
          </p>

          <h1 className="mt-6 font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Tu despacho en orden.{" "}
            <span className="bg-linear-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              Tus plazos, bajo control.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Lexova reúne expedientes, documentos legales con IA, agenda de plazos procesales, facturación y portal
            del cliente en una sola plataforma en español. Deja las hojas de cálculo y los chats sueltos: empieza a
            trabajar en menos de un día.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/registro" className="px-6 py-3 text-base">
              Probar la demo gratis
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonLink href="#precios" variant="secondary" className="px-6 py-3 text-base">
              Ver planes
            </ButtonLink>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
            {["Sin tarjeta", "Datos de ejemplo ficticios", "En español"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckIcon className="size-4 text-gold-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <DashboardMockup />
      </Container>
    </section>
  );
}
