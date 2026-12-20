import { CalendarIcon, FolderIcon, ReceiptIcon, SparkleDocIcon, UsersIcon } from "@/components/ui/Icons";

// Datos ilustrativos del mockup (no son datos reales).
const KPIS = [
  { label: "Expedientes activos", value: "128", trend: "+6 este mes" },
  { label: "Plazos esta semana", value: "7", trend: "2 vencen hoy" },
  { label: "Por cobrar", value: "$184,500", trend: "MXN" },
];

const DEADLINES = [
  { title: "Contestación de demanda", meta: "Exp. 412/2026 · Civil", when: "Hoy", tone: "bg-gold-400/15 text-gold-300" },
  { title: "Audiencia preliminar", meta: "Exp. 287/2026 · Laboral", when: "2 días", tone: "bg-celeste-300/15 text-celeste-200" },
  { title: "Recurso de apelación", meta: "Exp. 133/2026 · Mercantil", when: "5 días", tone: "bg-white/10 text-slate-300" },
];

const BARS = [38, 52, 44, 66, 58, 74, 82];

export function DashboardMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none" role="img" aria-label="Vista previa del panel de Lexova con expedientes, plazos y cobranza">
      <div aria-hidden="true" className="absolute -inset-6 rounded-[2rem] bg-linear-to-tr from-gold-500/15 via-transparent to-celeste-400/15 blur-2xl" />

      <div aria-hidden="true" className="relative overflow-hidden rounded-2xl border border-white/10 bg-navy-900/90 shadow-2xl shadow-black/50 backdrop-blur">
        {/* Barra de ventana */}
        <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="ml-3 rounded-md bg-white/5 px-3 py-1 text-[11px] text-slate-400">Lexova · Panel</span>
        </div>

        <div className="flex">
          {/* Barra lateral */}
          <div className="hidden flex-col items-center gap-4 border-r border-white/5 px-3 py-5 sm:flex">
            <span className="grid size-8 place-items-center rounded-lg bg-gold-400/15 text-gold-300">
              <FolderIcon className="size-4" />
            </span>
            {[CalendarIcon, SparkleDocIcon, ReceiptIcon, UsersIcon].map((I, i) => (
              <span key={i} className="grid size-8 place-items-center rounded-lg text-slate-500">
                <I className="size-4" />
              </span>
            ))}
          </div>

          <div className="flex-1 space-y-4 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-500">Lunes, 26 de octubre</p>
                <p className="font-serif text-base text-white">Buenos días, Lic. Ramírez</p>
              </div>
              <span className="rounded-full bg-celeste-300/10 px-2.5 py-1 text-[10px] font-medium text-celeste-200">
                Plan Profesional
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {KPIS.map((kpi) => (
                <div key={kpi.label} className="rounded-xl border border-white/5 bg-navy-800/70 p-3">
                  <p className="text-[10px] leading-tight text-slate-400">{kpi.label}</p>
                  <p className="mt-1.5 text-lg font-semibold text-white">{kpi.value}</p>
                  <p className="text-[10px] text-celeste-300">{kpi.trend}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-[1.3fr_1fr]">
              <div className="rounded-xl border border-white/5 bg-navy-800/70 p-3">
                <p className="text-[11px] font-medium text-slate-300">Próximos plazos</p>
                <ul className="mt-2 space-y-2">
                  {DEADLINES.map((d) => (
                    <li key={d.title} className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[11px] text-white">{d.title}</p>
                        <p className="truncate text-[10px] text-slate-500">{d.meta}</p>
                      </div>
                      <span className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-medium ${d.tone}`}>{d.when}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/5 bg-navy-800/70 p-3">
                <p className="text-[11px] font-medium text-slate-300">Cobranza mensual</p>
                <div className="mt-3 flex h-20 items-end gap-1.5">
                  {BARS.map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`flex-1 rounded-t ${i === BARS.length - 1 ? "bg-gold-400" : "bg-celeste-400/60"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tarjetas flotantes */}
      <div aria-hidden="true" className="animate-float absolute -bottom-14 -left-2 hidden w-60 rounded-xl border border-gold-400/30 bg-navy-800/95 p-3.5 shadow-xl shadow-black/40 sm:block lg:-left-10">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-gold-400/15 text-gold-300">
            <SparkleDocIcon className="size-4" />
          </span>
          <div>
            <p className="text-xs font-medium text-white">Borrador generado con IA</p>
            <p className="text-[10px] text-slate-400">Contestación de demanda · listo para revisión</p>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="animate-float-delayed absolute -top-5 -right-2 hidden rounded-xl border border-celeste-300/30 bg-navy-800/95 px-3.5 py-2.5 shadow-xl shadow-black/40 sm:block lg:-right-6">
        <p className="text-[10px] text-slate-400">Pago recibido</p>
        <p className="text-sm font-semibold text-celeste-200">$18,500 MXN</p>
      </div>
    </div>
  );
}
