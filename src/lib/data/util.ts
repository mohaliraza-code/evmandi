import type { Listing, ListingQuery } from "./types";
import { isFeatured } from "./types";

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function makeSlug(title: string, city: string, id: string) {
  return `${slugify(`${title} ${city}`)}-${id.replace(/-/g, "").slice(0, 8)}`;
}

/** Shared filter and sort, used by the demo store (Supabase does the same in SQL). */
export function applyQuery(all: Listing[], q: ListingQuery) {
  const words = (q.q || "").toLowerCase().split(/\s+/).filter(Boolean);
  let items = all.filter(
    (l) =>
      l.status === "active" &&
      (!q.category || l.category === q.category) &&
      (!q.city || l.city === q.city) &&
      (!q.brand || l.brand === q.brand) &&
      (!q.condition || l.condition === q.condition) &&
      (!q.battery || l.batteryType === q.battery) &&
      (q.minPrice == null || l.price >= q.minPrice) &&
      (q.maxPrice == null || l.price <= q.maxPrice) &&
      words.every((w) => `${l.title} ${l.brand} ${l.model} ${l.city} ${l.description}`.toLowerCase().includes(w)),
  );
  const byDate = (a: Listing, b: Listing) => b.createdAt.localeCompare(a.createdAt);
  const sorters: Record<string, (a: Listing, b: Listing) => number> = {
    newest: byDate,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    featured: (a, b) => Number(isFeatured(b)) - Number(isFeatured(a)) || byDate(a, b),
  };
  items = items.sort(sorters[q.sort || "featured"]);
  const perPage = q.perPage || 24;
  const page = Math.max(1, q.page || 1);
  const total = items.length;
  return { items: items.slice((page - 1) * perPage, page * perPage), total, page, pages: Math.max(1, Math.ceil(total / perPage)) };
}
