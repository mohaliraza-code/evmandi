import type { Dict } from "./i18n";

const group = new Intl.NumberFormat("en-PK");

/** "Rs 1,85,000" style is how Pakistani buyers read prices; lakh/crore for big numbers. */
export function priceShort(n: number) {
  if (n >= 10000000) return `Rs ${trim(n / 10000000)} crore`;
  if (n >= 100000) return `Rs ${trim(n / 100000)} lakh`;
  return `Rs ${group.format(n)}`;
}
export const priceFull = (n: number) => `Rs ${group.format(n)}`;
const trim = (x: number) => (Math.round(x * 100) / 100).toString();

export function ago(iso: string, t: Dict) {
  const m = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 60) return `${Math.max(1, m)} ${t.agoMin}`;
  if (m < 1440) return `${Math.floor(m / 60)} ${t.agoHour}`;
  const d = Math.floor(m / 1440);
  return d === 1 ? t.agoOneDay : `${d} ${t.agoDay}`;
}

export const phoneIntl = (p: string) => `92${p.replace(/^0/, "")}`;
export const phonePretty = (p: string) => p.replace(/^(\d{4})(\d{7})$/, "$1-$2");
