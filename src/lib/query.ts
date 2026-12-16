import { BATTERY_TYPES, type BatteryType, type CategorySlug } from "./config";
import type { ListingQuery, Sort } from "./data/types";

export type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() || undefined;
const num = (v: string | undefined) => {
  const n = v ? Number(v.replace(/[^0-9]/g, "")) : NaN;
  return Number.isFinite(n) && n > 0 ? n : undefined;
};

export function parseQuery(sp: SP, category?: CategorySlug): ListingQuery {
  const cond = one(sp.condition);
  const bat = one(sp.battery);
  const sort = one(sp.sort);
  return {
    category,
    q: one(sp.q)?.slice(0, 80),
    city: one(sp.city),
    brand: one(sp.brand),
    condition: cond === "new" || cond === "used" ? cond : undefined,
    battery: BATTERY_TYPES.includes(bat as BatteryType) ? (bat as BatteryType) : undefined,
    minPrice: num(one(sp.minPrice)),
    maxPrice: num(one(sp.maxPrice)),
    sort: (["featured", "newest", "price-asc", "price-desc"] as Sort[]).includes(sort as Sort) ? (sort as Sort) : "featured",
    page: num(one(sp.page)) || 1,
  };
}

/** Build a URL keeping the current filters, with some changed. */
export function withParams(base: string, q: ListingQuery, patch: Record<string, string | number | undefined>) {
  const p = new URLSearchParams();
  const all: Record<string, unknown> = {
    q: q.q, city: q.city, brand: q.brand, condition: q.condition, battery: q.battery,
    minPrice: q.minPrice, maxPrice: q.maxPrice, sort: q.sort === "featured" ? undefined : q.sort, page: q.page && q.page > 1 ? q.page : undefined,
    ...patch,
  };
  for (const [k, v] of Object.entries(all)) if (v !== undefined && v !== "") p.set(k, String(v));
  const s = p.toString();
  return s ? `${base}?${s}` : base;
}
