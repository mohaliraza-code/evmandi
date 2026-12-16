/**
 * Used EV price estimate for Pakistan.
 *
 * An EV is two things with different lives: the body (frame, motor, controller) and the battery.
 * The body loses value like any bike or car. The battery loses value with age and charge cycles,
 * and lead-acid wears out much faster than lithium. So we value them apart and add them up.
 *
 * These are rule-of-thumb figures from Pakistani market prices (Nov–Dec 2026), not a quote.
 * Tune them here; every screen (calculator page, post ad, ad page) uses this one function.
 */

export type Kind = "bike" | "car";
export type Battery = "lithium" | "lead-acid" | "graphene";
export type Condition = "excellent" | "good" | "fair";

export type ValuationInput = {
  kind: Kind;
  newPrice: number; // price when bought new, in rupees
  year: number; // model year
  battery: Battery;
  batteryHealth?: number; // 1–100 %, if the seller knows it
  condition: Condition;
  km?: number;
};

export type Valuation = { low: number; fair: number; high: number; batteryHealth: number; age: number };

/** Share of the new price that is the battery pack. */
const BATTERY_SHARE: Record<Kind, Record<Battery, number>> = {
  bike: { lithium: 0.33, graphene: 0.25, "lead-acid": 0.2 },
  car: { lithium: 0.35, graphene: 0.35, "lead-acid": 0.35 },
};

/** Battery health lost per year when the seller doesn't know it. */
const HEALTH_LOSS_PER_YEAR: Record<Kind, Record<Battery, number>> = {
  bike: { lithium: 0.12, graphene: 0.25, "lead-acid": 0.4 },
  car: { lithium: 0.03, graphene: 0.03, "lead-acid": 0.03 },
};

const CONDITION: Record<Condition, number> = { excellent: 1.05, good: 1, fair: 0.88 };

/** Typical new prices, used when the seller doesn't know the original price. Mid-points of market ranges. */
export const TYPICAL_NEW_PRICE: Record<Battery, number> = { lithium: 285000, graphene: 230000, "lead-acid": 175000 };

/** New EV car showroom prices after Budget 2026-27 (same list as the EV car price calculator page). */
export const CAR_MODELS: { name: string; price: number }[] = [
  { name: "BYD Atto 2 Premium", price: 7290000 },
  { name: "BYD Atto 3 Advance", price: 8990000 },
  { name: "BYD Seal Dynamic", price: 14790000 },
  { name: "BYD Seal Premium", price: 16990000 },
  { name: "BYD Sealion 7 Advanced", price: 15490000 },
  { name: "BYD Shark 6 Premium", price: 19950000 },
];

export function currentYear() {
  return new Date().getFullYear();
}

export function estimate(i: ValuationInput): Valuation | null {
  if (!(i.newPrice > 0) || !(i.year > 2000)) return null;
  const age = Math.max(0, currentYear() - i.year);
  const share = BATTERY_SHARE[i.kind][i.battery];

  // Body: first year hits hardest, then a steady yearly drop, never below a floor.
  const firstYear = i.kind === "bike" ? 0.8 : 0.85;
  const perYear = i.kind === "bike" ? 0.88 : 0.9;
  const bodyFactor = age === 0 ? 0.92 : Math.max(0.25, firstYear * Math.pow(perYear, age - 1));

  const health =
    i.batteryHealth && i.batteryHealth > 0
      ? Math.min(100, i.batteryHealth) / 100
      : Math.max(i.battery === "lead-acid" ? 0.1 : 0.25, 1 - HEALTH_LOSS_PER_YEAR[i.kind][i.battery] * Math.max(age, 0.5));

  let value = i.newPrice * (1 - share) * bodyFactor + i.newPrice * share * health;
  value *= CONDITION[i.condition];

  // Heavy use: bikes over 20,000 km, cars over 15,000 km a year.
  if (i.km && i.km > 0) {
    const normal = i.kind === "bike" ? 20000 : 15000 * Math.max(1, age);
    if (i.km > normal) value *= Math.max(0.85, 1 - ((i.km - normal) / normal) * 0.1);
  }

  const step = i.kind === "bike" ? 1000 : 10000;
  const r = (n: number) => Math.round(n / step) * step;
  return { low: r(value * 0.9), fair: r(value), high: r(value * 1.1), batteryHealth: Math.round(health * 100), age };
}

/** Where an asking price sits against the estimate. */
export function verdict(asking: number, v: Valuation): "low" | "fair" | "high" {
  if (asking < v.low) return "low";
  if (asking > v.high) return "high";
  return "fair";
}
