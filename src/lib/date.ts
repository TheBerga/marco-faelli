// Content dates are calendar days ("2026-11-14"); format them in UTC so they never shift.
const parse = (day: string) => new Date(`${day}T00:00:00Z`);
const format = (day: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', ...options }).format(parse(day));

export const longDate = (day: string) => format(day, { day: 'numeric', month: 'long', year: 'numeric' });
export const dayNumber = (day: string) => format(day, { day: 'numeric' });
export const monthShort = (day: string) => format(day, { month: 'short' }).replace('.', '');
export const monthLong = (day: string) => format(day, { month: 'long' });
export const weekday = (day: string) => format(day, { weekday: 'long' });
export const year = (day: string) => day.slice(0, 4);
export const today = () => new Date().toISOString().slice(0, 10);
export const toDate = parse;

/** "Dal 19 al 20 dicembre 2026", dropping the parts both days share. */
export function dateRange(from: string, to: string) {
  const sameYear = from.slice(0, 4) === to.slice(0, 4);
  const sameMonth = sameYear && from.slice(0, 7) === to.slice(0, 7);
  const start = sameMonth
    ? dayNumber(from)
    : format(from, sameYear ? { day: 'numeric', month: 'long' } : { day: 'numeric', month: 'long', year: 'numeric' });
  return `Dal ${start} al ${longDate(to)}`;
}
