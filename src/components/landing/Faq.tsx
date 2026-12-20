import { Container, SectionHeading } from "@/components/ui/Container";
import { ChevronDownIcon } from "@/components/ui/Icons";

const FAQS = [
  {
    q: "¿Qué tan seguros están los datos de mi despacho y de mis clientes?",
    a: "La información viaja y se almacena cifrada. Cada usuario accede solo a lo que su rol permite y queda registro de quién consultó cada expediente. Lexova está diseñado para ayudarte a cumplir con la legislación de protección de datos personales aplicable a tu despacho.",
  },
  {
    q: "¿Mis documentos se usan para entrenar inteligencia artificial?",
    a: "No. Tus documentos y los datos de tus clientes no se usan para entrenar modelos de IA de terceros. La IA solo genera borradores a partir de tus plantillas y siempre requieren tu revisión.",
  },
  {
    q: "¿Puedo migrar los casos que ya tengo en Excel, Word o Drive?",
    a: "Sí. Durante el onboarding te ayudamos a importar tus expedientes, clientes y plazos vigentes desde hojas de cálculo y carpetas. La mayoría de los despachos queda operando en menos de un día.",
  },
  {
    q: "¿Cuántos abogados incluye cada plan?",
    a: "El plan Esencial incluye hasta 10 abogados y el plan Profesional hasta 20, con un solo cargo mensual por despacho. Si tu equipo es más grande o necesitas murallas éticas e integraciones, agenda una demo para cotizar el plan Despacho.",
  },
  {
    q: "¿La demo tiene algún costo?",
    a: "No. Esta es una versión demo de un proyecto de portafolio: no se cobra nada ni se pide método de pago. Los precios de la sección de planes son ilustrativos.",
  },
  {
    q: "¿Cómo pruebo la demo?",
    a: "Crea una cuenta con tu correo y una contraseña desde «Probar demo». Entrarás de inmediato a un despacho propio con clientes y expedientes ficticios.",
  },
  {
    q: "¿Puedo subir información real de mis clientes?",
    a: "No. La demo es solo para explorar el software: no subas datos reales ni confidenciales. Los datos de la demo se pueden borrar en cualquier momento.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-white/5 py-24">
      <Container>
        <SectionHeading eyebrow="Preguntas frecuentes" title="Resolvemos tus dudas" />

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-white/10 rounded-2xl border border-white/10 bg-navy-900/60">
          {FAQS.map(({ q, a }) => (
            <details key={q} className="group px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-medium text-white transition hover:text-gold-300">
                {q}
                <ChevronDownIcon className="size-5 shrink-0 text-celeste-300 transition group-open:rotate-180" />
              </summary>
              <p className="pb-6 leading-relaxed text-slate-400">{a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
