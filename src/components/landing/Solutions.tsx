import { Container, SectionHeading } from "@/components/ui/Container";
import { AlertIcon, ClockIcon, WalletIcon } from "@/components/ui/Icons";

const PAINS = [
  {
    icon: AlertIcon,
    problem: "Un plazo vencido puede costar un caso.",
    solution:
      "Lexova calcula los plazos procesales en días hábiles desde la notificación y te avisa a ti y a tu equipo antes de que venzan.",
  },
  {
    icon: ClockIcon,
    problem: "Redactar desde cero consume horas facturables.",
    solution:
      "Genera borradores de demandas, contratos y acuerdos a partir de tus plantillas, con IA y siempre con tu revisión antes de firmar o presentar.",
  },
  {
    icon: WalletIcon,
    problem: "Cobrar honorarios a tiempo es una persecución.",
    solution:
      "Registra tiempo por caso, factura por horas, igualas o resultado, y deja que los recordatorios de pago trabajen por ti.",
  },
];

const AREAS = ["Civil", "Laboral", "Mercantil", "Familiar", "Penal", "Administrativo"];

export function Solutions() {
  return (
    <section id="soluciones" className="border-t border-white/5 py-24">
      <Container>
        <SectionHeading
          eyebrow="Soluciones"
          title="Menos tiempo administrando, más tiempo litigando"
          description="Si hoy llevas tus casos entre hojas de cálculo, WhatsApp y carpetas sueltas, Lexova pone todo en un solo lugar."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PAINS.map(({ icon: Icon, problem, solution }) => (
            <article key={problem} className="rounded-2xl border border-white/10 bg-navy-900/60 p-7">
              <span className="grid size-11 place-items-center rounded-xl bg-celeste-300/10 text-celeste-300">
                <Icon />
              </span>
              <h3 className="mt-5 font-serif text-xl text-white">{problem}</h3>
              <p className="mt-3 leading-relaxed text-slate-400">{solution}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm text-slate-500">Configurable por área de práctica:</span>
          {AREAS.map((area) => (
            <span key={area} className="rounded-full border border-gold-400/25 px-3.5 py-1 text-sm text-gold-300">
              {area}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
