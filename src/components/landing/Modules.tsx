import { Container, SectionHeading } from "@/components/ui/Container";
import { CalendarIcon, FolderIcon, ReceiptIcon, ShieldIcon, SparkleDocIcon, UsersIcon } from "@/components/ui/Icons";

const MODULES = [
  {
    icon: FolderIcon,
    title: "Gestión de expedientes",
    description: "Un expediente digital por caso con partes, documentos, actuaciones, plazos y notas internas.",
    points: ["Plantillas por tipo de proceso", "Control de versiones", "Búsqueda rápida en todo el despacho"],
  },
  {
    icon: SparkleDocIcon,
    title: "Documentos con IA",
    description: "Primeros borradores de demandas, contestaciones, contratos y acuerdos en minutos.",
    points: ["Plantillas con variables y cláusulas condicionales", "Biblioteca de cláusulas propia", "Revisión humana obligatoria"],
  },
  {
    icon: CalendarIcon,
    title: "Agenda de plazos",
    description: "Calendario compartido por caso y por abogado, con alertas que llegan antes del vencimiento.",
    points: ["Cálculo de plazos en días hábiles", "Recordatorios de audiencias", "Sincronización con Google y Outlook"],
  },
  {
    icon: ReceiptIcon,
    title: "Facturación y cobro",
    description: "Del tiempo registrado a la factura cobrada, sin perseguir pagos a mano.",
    points: ["Cobro por horas, igualas o resultado", "Recordatorios automáticos de pago", "Cuentas por cobrar al día"],
  },
  {
    icon: UsersIcon,
    title: "Portal y CRM de clientes",
    description: "Tus clientes consultan el estado de su asunto, documentos y facturas sin llamar al despacho.",
    points: ["Historial de cada interacción", "Citas en línea", "Seguimiento de prospectos"],
  },
  {
    icon: ShieldIcon,
    title: "Seguridad y cumplimiento",
    description: "El secreto profesional no es opcional: tu información, protegida y bajo tu control.",
    points: ["Cifrado en tránsito y en reposo", "Accesos por rol y bitácora de auditoría", "Tus documentos no entrenan IA de terceros"],
  },
];

export function Modules() {
  return (
    <section id="modulos" className="relative border-t border-white/5 py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-linear-to-b from-navy-900/60 to-transparent" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Módulos"
          title="Todo tu despacho, en una sola plataforma"
          description="Seis módulos que trabajan juntos: lo que registras en un expediente aparece en tu agenda, tus documentos y tu facturación."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map(({ icon: Icon, title, description, points }) => (
            <article
              key={title}
              className="group rounded-2xl border border-white/10 bg-navy-900/60 p-7 transition hover:border-gold-400/40 hover:bg-navy-900"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-gold-400/10 text-gold-300 transition group-hover:bg-gold-400/20">
                <Icon />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-400">{description}</p>
              <ul className="mt-5 space-y-2 border-t border-white/5 pt-5">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-celeste-300" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
