import { randomUUID } from "node:crypto";
import type { Listing, ListingStatus, NewListing, Store } from "./types";
import { applyQuery, makeSlug } from "./util";

/**
 * Demo store: used when Supabase is not configured. Data lives in memory and
 * resets when the server restarts. All seeded ads are marked as samples.
 */

type Seed = [title: string, brand: string, model: string, price: number, city: string, battery: Listing["batteryType"], condition: Listing["condition"], rangeKm: number, sellerType: Listing["sellerType"]];

const SEEDS: Seed[] = [
  ["Jolta JE-70D, lithium, 2026 model", "Jolta", "JE-70D", 185000, "Lahore", "lithium", "new", 90, "dealer"],
  ["Evee C1 Air with graphene battery", "Evee", "C1 Air", 229000, "Karachi", "graphene", "new", 80, "dealer"],
  ["Metro E8S, used 6 months, like new", "Metro", "E8S", 165000, "Islamabad", "lithium", "used", 75, "individual"],
  ["Yadea G5 electric bike", "Yadea", "G5", 345000, "Lahore", "lithium", "new", 85, "dealer"],
  ["Vlektra Bolt, single owner", "Vlektra", "Bolt", 310000, "Karachi", "lithium", "used", 120, "individual"],
  ["Road Prince e-bike, lead acid", "Road Prince", "E-Pro", 118000, "Faisalabad", "lead-acid", "used", 55, "individual"],
  ["Jolta JE-PRO, 2 batteries", "Jolta", "JE-PRO", 210000, "Rawalpindi", "lithium", "new", 110, "dealer"],
  ["Evee Nisa for ladies, white", "Evee", "Nisa", 189000, "Multan", "graphene", "new", 70, "dealer"],
  ["Okla e-bike, 1 year used", "Okla", "OK-1", 140000, "Peshawar", "lead-acid", "used", 60, "individual"],
  ["Metro T9 Sports, fresh battery", "Metro", "T9", 255000, "Gujranwala", "lithium", "used", 95, "individual"],
  ["Crown e-bike, showroom condition", "Crown", "CR-E", 159000, "Sialkot", "lithium", "new", 80, "dealer"],
  ["United e-bike, student use", "United", "US-E", 99000, "Hyderabad", "lead-acid", "used", 50, "individual"],
];

function seed(): Listing[] {
  const now = Date.now();
  return SEEDS.map(([title, brand, model, price, city, batteryType, condition, rangeKm, sellerType], i) => {
    const id = randomUUID();
    return {
      id,
      slug: makeSlug(title, city, id),
      category: "e-bikes",
      title,
      brand,
      model,
      year: condition === "new" ? 2026 : 2025,
      condition,
      price,
      city,
      area: "",
      batteryType,
      batteryCapacity: batteryType === "lead-acid" ? "72V 20Ah" : "72V 32Ah",
      batteryHealth: condition === "used" ? 92 - (i % 4) * 6 : null,
      batteryVerified: condition === "used" && i % 2 === 0,
      rangeKm,
      topSpeed: 50 + (i % 4) * 5,
      motorWatts: 1000 + (i % 3) * 500,
      mileageKm: condition === "used" ? 2000 + i * 900 : 0,
      description:
        "This is a sample ad to show how listings look on EV Mandi. Real ads from sellers and dealers will appear here at launch.",
      images: [],
      sellerName: sellerType === "dealer" ? `${brand} Dealer ${city}` : "Sample Seller",
      sellerPhone: "03000000000",
      sellerType,
      status: "active",
      featuredDays: i < 3 ? 7 : null,
      featuredUntil: i < 3 ? new Date(now + 6 * 86400000).toISOString() : null,
      paymentStatus: i < 3 ? "verified" : "none",
      paymentRef: "",
      paymentProof: "",
      views: 40 + ((i * 37) % 300),
      createdAt: new Date(now - i * 7 * 3600000).toISOString(),
      sample: true,
    };
  });
}

const g = globalThis as unknown as { __evmandiDemo?: Listing[] };
const db = () => (g.__evmandiDemo ??= seed());

async function toDataUrl(f: File) {
  const buf = Buffer.from(await f.arrayBuffer());
  return `data:${f.type || "image/jpeg"};base64,${buf.toString("base64")}`;
}

export const demoStore: Store = {
  mode: "demo",
  async search(q) {
    return applyQuery(db(), q);
  },
  async featured(limit) {
    return applyQuery(db(), { sort: "featured", perPage: limit }).items;
  },
  async bySlug(slug) {
    return db().find((l) => l.slug === slug) ?? null;
  },
  async byId(id) {
    return db().find((l) => l.id === id) ?? null;
  },
  async countByCategory() {
    const out: Record<string, number> = {};
    for (const l of db()) if (l.status === "active") out[l.category] = (out[l.category] || 0) + 1;
    return out;
  },
  async create(input: NewListing, photos: File[]) {
    const id = randomUUID();
    const l: Listing = {
      ...input,
      id,
      slug: makeSlug(input.title, input.city, id),
      images: await Promise.all(photos.map(toDataUrl)),
      status: "pending",
      batteryVerified: false,
      featuredUntil: null,
      paymentStatus: input.featuredDays ? "awaiting" : "none",
      paymentRef: "",
      paymentProof: "",
      views: 0,
      createdAt: new Date().toISOString(),
    };
    db().unshift(l);
    return l;
  },
  async submitPayment(id, ref, proof) {
    const l = db().find((x) => x.id === id);
    if (!l) throw new Error("Ad not found");
    l.paymentRef = ref;
    if (proof) l.paymentProof = await toDataUrl(proof);
    l.paymentStatus = "submitted";
  },
  async addView(id) {
    const l = db().find((x) => x.id === id);
    if (l) l.views++;
  },
  async adminList(status) {
    if (status === "payments") return db().filter((l) => l.paymentStatus === "submitted" || l.paymentStatus === "awaiting");
    return db().filter((l) => l.status === status);
  },
  async setBatteryVerified(id, verified) {
    const l = db().find((x) => x.id === id);
    if (l) l.batteryVerified = verified;
  },
  async setStatus(id, status: ListingStatus) {
    const l = db().find((x) => x.id === id);
    if (l) l.status = status;
  },
  async verifyPayment(id) {
    const l = db().find((x) => x.id === id);
    if (!l || !l.featuredDays) return;
    l.paymentStatus = "verified";
    l.featuredUntil = new Date(Date.now() + l.featuredDays * 86400000).toISOString();
    if (l.status === "pending") l.status = "active";
  },
  async bulkCreate(rows) {
    for (const r of rows) {
      const id = randomUUID();
      db().unshift({
        ...r, id, slug: makeSlug(r.title, r.city, id), images: [], status: "active", batteryVerified: false, featuredUntil: null,
        paymentStatus: "none", paymentRef: "", paymentProof: "", views: 0, createdAt: new Date().toISOString(),
      });
    }
    return rows.length;
  },
};
