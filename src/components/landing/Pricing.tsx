import { ButtonLink } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Container";
import { CheckIcon } from "@/components/ui/Icons";
import { formatMXN, PLANS } from "@/lib/plans";

export function Pricing() {
  return (
    <section id="precios" className="relative overflow-x-clip border-t border-white/5 py-24">
      <div aria-hidden="true" className="pointer-events-none absolute top-1/3 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-gold-500/5 blur-3xl" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Precios"
          title="Un precio claro para tu despacho"
          description="Precios ilustrativos del producto en desarrollo. En esta versión demo no hay cobros: crea una cuenta y explora el plan Profesional gratis."
        />

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                plan.highlighted
                  ? "border-gold-400/60 bg-linear-to-b from-navy-800 to-navy-900 shadow-2xl shadow-gold-500/10 lg:-my-4 lg:py-12"
                  : "border-white/10 bg-navy-900/60"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold-400 px-3.5 py-1 text-xs font-semibold text-navy-950">
                  Recomendado
                </span>
              )}

              <h3 className="font-serif text-2xl text-white">{plan.name}</h3>
              <p className="mt-2 min-h-12 text-sm leading-relaxed text-slate-400">{plan.tagline}</p>

              <div className="mt-6">
                {plan.price !== null ? (
                  <p className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-semibold tracking-tight text-white">{formatMXN(plan.price)}</span>
                    <span className="text-sm text-slate-400">MXN / mes</span>
                  </p>
                ) : (
                  <p className="text-4xl font-semibold tracking-tight text-white">A la medida</p>
                )}
                <p className="mt-2 text-sm font-medium text-celeste-300">
                  {plan.maxLawyers ? `Hasta ${plan.maxLawyers} abogados incluidos` : "Equipos grandes o necesidades avanzadas"}
                </p>
              </div>

              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-gold-400" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <ButtonLink href="/registro" variant={plan.highlighted ? "primary" : "secondary"} className="w-full py-3">
                  Crear cuenta demo
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          Versión demo · proyecto de portafolio. No se solicita ningún método de pago.
        </p>
      </Container>
    </section>
  );
}
