// Utilidades de fecha con zona horaria del despacho, sin dependencias externas.

const DAY_MS = 24 * 60 * 60 * 1000;

function zonedParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { year: get("year"), month: get("month"), day: get("day"), hour: get("hour") };
}

/** Diferencia en minutos entre la zona horaria y UTC en ese instante (p. ej. -360). */
function offsetMinutes(date: Date, timeZone: string): number {
  const name =
    new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "longOffset" })
      .formatToParts(date)
      .find((p) => p.type === "timeZoneName")?.value ?? "GMT";
  const match = name.match(/GMT([+-])(\d{2}):(\d{2})/);
  if (!match) return 0;
  const sign = match[1] === "-" ? -1 : 1;
  return sign * (Number(match[2]) * 60 + Number(match[3]));
}

/** Medianoche (inicio del día) de `date` en la zona horaria indicada. */
export function startOfDay(date: Date, timeZone: string): Date {
  const { year, month, day } = zonedParts(date, timeZone);
  const utcMidnight = Date.UTC(year, month - 1, day);
  return new Date(utcMidnight - offsetMinutes(new Date(utcMidnight), timeZone) * 60_000);
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY_MS);
}

/** Días naturales entre hoy y `target` (0 = hoy, 1 = mañana, negativo = vencido). */
export function daysUntil(target: Date, timeZone: string, now = new Date()): number {
  return Math.round((startOfDay(target, timeZone).getTime() - startOfDay(now, timeZone).getTime()) / DAY_MS);
}

export function greeting(timeZone: string, now = new Date()): string {
  const { hour } = zonedParts(now, timeZone);
  if (hour < 12) return "Buenos días";
  if (hour < 19) return "Buenas tardes";
  return "Buenas noches";
}

export function formatShortDate(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("es-MX", { timeZone, day: "numeric", month: "short" }).format(date);
}

/** "Hoy", "Mañana", "En 3 días", "Hace 2 días". */
export function relativeDay(target: Date, timeZone: string, now = new Date()): string {
  const days = daysUntil(target, timeZone, now);
  if (days === 0) return "Hoy";
  if (days === 1) return "Mañana";
  if (days === -1) return "Ayer";
  return days > 0 ? `En ${days} días` : `Hace ${-days} días`;
}
