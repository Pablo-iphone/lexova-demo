import { Container, SectionHeading } from "@/components/ui/Container";
import { ChatIcon, ClockIcon, LockIcon, MapPinIcon, WalletIcon } from "@/components/ui/Icons";

const DIFFERENTIATORS = [
  {
    icon: ClockIcon,
    title: "Operando en menos de un día",
    text: "Te acompañamos en la configuración inicial y la carga de tus primeros expedientes. Sin proyectos de implementación de meses.",
  },
  {
    icon: ChatIcon,
    title: "Soporte en español",
    text: "Hablas con personas que entienden cómo trabaja un despacho, no con un centro de ayuda traducido.",
  },
  {
    icon: MapPinIcon,
    title: "Plantillas de tu jurisdicción",
    text: "Formatos y cálculo de plazos adaptados a la legislación y los tribunales donde litigas, desde el primer día.",
  },
  {
    icon: WalletIcon,
    title: "Precio pensado para despachos pequeños",
    text: "Un sistema a la medida puede costar cientos de miles de pesos. Lexova cabe en el presupuesto de un despacho de 1 a 20 abogados.",
  },
];

export function Trust() {
  return (
    <section id="nosotros" className="border-t border-white/5 py-24">
      <Container>
        <SectionHeading
          eyebrow="Por qué Lexova"
          title="Hecho para el despacho que no tiene área de sistemas"
          description="Lexova nace para los abogados independientes y despachos pequeños y medianos que hoy están peor atendidos por el software legal."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {DIFFERENTIATORS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-5 rounded-2xl border border-white/10 bg-navy-900/60 p-7">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-celeste-300/10 text-celeste-300">
                <Icon />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-400">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start gap-6 rounded-2xl border border-gold-400/30 bg-linear-to-r from-navy-800 to-navy-900 p-8 sm:flex-row sm:items-center">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold-400/15 text-gold-300">
            <LockIcon className="size-7" />
          </span>
          <div>
            <h3 className="font-serif text-2xl text-white">Tu información es tuya. Punto.</h3>
            <p className="mt-2 max-w-3xl leading-relaxed text-slate-300">
              Tus documentos y los datos de tus clientes nunca se usan para entrenar modelos de IA de terceros. Todo
              documento generado con IA pasa por tu revisión antes de presentarse o firmarse.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
