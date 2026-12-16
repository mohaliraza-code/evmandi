import "server-only";
import { randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Listing, ListingQuery, NewListing, Page, Store } from "./types";
import { makeSlug } from "./util";

type Row = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

const toListing = (r: Row): Listing => ({
  id: r.id, slug: r.slug, category: r.category, title: r.title, brand: r.brand, model: r.model, year: r.year,
  condition: r.condition, price: r.price, city: r.city, area: r.area, batteryType: r.battery_type,
  batteryCapacity: r.battery_capacity, batteryHealth: r.battery_health ?? null, batteryVerified: !!r.battery_verified, rangeKm: r.range_km, topSpeed: r.top_speed, motorWatts: r.motor_watts,
  mileageKm: r.mileage_km, description: r.description, images: r.images || [], sellerName: r.seller_name,
  sellerPhone: r.seller_phone, sellerType: r.seller_type, status: r.status, featuredDays: r.featured_days,
  featuredUntil: r.featured_until, paymentStatus: r.payment_status, paymentRef: r.payment_ref,
  paymentProof: r.payment_proof, views: r.views, createdAt: r.created_at,
});

const toRow = (l: NewListing) => ({
  category: l.category, title: l.title, brand: l.brand, model: l.model, year: l.year, condition: l.condition,
  price: l.price, city: l.city, area: l.area, battery_type: l.batteryType, battery_capacity: l.batteryCapacity, battery_health: l.batteryHealth,
  range_km: l.rangeKm, top_speed: l.topSpeed, motor_watts: l.motorWatts, mileage_km: l.mileageKm,
  description: l.description, seller_name: l.sellerName, seller_phone: l.sellerPhone, seller_type: l.sellerType,
  featured_days: l.featuredDays,
});

const like = (s: string) => `%${s.replace(/[%_,()\\]/g, " ").trim()}%`;

export function supabaseStore(url: string, key: string): Store {
  const sb: SupabaseClient = createClient(url, key, { auth: { persistSession: false } });
  const ok = <T,>(r: { data: T; error: { message: string } | null }) => {
    if (r.error) throw new Error(r.error.message);
    return r.data;
  };
  async function upload(bucket: string, path: string, f: File) {
    ok(await sb.storage.from(bucket).upload(path, f, { contentType: f.type || "image/jpeg", upsert: true }));
    return bucket === "listing-photos" ? sb.storage.from(bucket).getPublicUrl(path).data.publicUrl : path;
  }

  return {
    mode: "supabase",
    async search(q: ListingQuery): Promise<Page<Listing>> {
      const perPage = q.perPage || 24;
      const page = Math.max(1, q.page || 1);
      let s = sb.from("public_listings").select("*", { count: "exact" });
      if (q.category) s = s.eq("category", q.category);
      if (q.city) s = s.eq("city", q.city);
      if (q.brand) s = s.eq("brand", q.brand);
      if (q.condition) s = s.eq("condition", q.condition);
      if (q.battery) s = s.eq("battery_type", q.battery);
      if (q.minPrice != null) s = s.gte("price", q.minPrice);
      if (q.maxPrice != null) s = s.lte("price", q.maxPrice);
      for (const w of (q.q || "").toLowerCase().split(/\s+/).filter(Boolean).slice(0, 6)) s = s.ilike("search_text", like(w));
      const sort = q.sort || "featured";
      if (sort === "featured") s = s.order("is_featured", { ascending: false }).order("created_at", { ascending: false });
      else if (sort === "newest") s = s.order("created_at", { ascending: false });
      else s = s.order("price", { ascending: sort === "price-asc" });
      const r = await s.range((page - 1) * perPage, page * perPage - 1);
      const rows = ok(r) as Row[];
      const total = r.count || 0;
      return { items: rows.map(toListing), total, page, pages: Math.max(1, Math.ceil(total / perPage)) };
    },
    async featured(limit) {
      const rows = ok(await sb.from("public_listings").select("*").order("is_featured", { ascending: false }).order("created_at", { ascending: false }).limit(limit));
      return (rows as Row[]).map(toListing);
    },
    async bySlug(slug) {
      const rows = ok(await sb.from("listings").select("*").eq("slug", slug).limit(1)) as Row[];
      return rows[0] ? toListing(rows[0]) : null;
    },
    async byId(id) {
      const rows = ok(await sb.from("listings").select("*").eq("id", id).limit(1)) as Row[];
      return rows[0] ? toListing(rows[0]) : null;
    },
    async countByCategory() {
      const rows = ok(await sb.from("category_counts").select("*")) as Row[];
      return Object.fromEntries(rows.map((r) => [r.category, r.n]));
    },
    async create(input, photos) {
      const id = randomUUID();
      const images = await Promise.all(photos.map((f, i) => upload("listing-photos", `${id}/${i + 1}-${Date.now()}.jpg`, f)));
      const row = {
        ...toRow(input), id, slug: makeSlug(input.title, input.city, id), images, status: "pending",
        payment_status: input.featuredDays ? "awaiting" : "none",
      };
      const rows = ok(await sb.from("listings").insert(row).select("*")) as Row[];
      return toListing(rows[0]);
    },
    async submitPayment(id, ref, proof) {
      const patch: Row = { payment_ref: ref, payment_status: "submitted" };
      if (proof) patch.payment_proof = await upload("payment-proofs", `${id}/${Date.now()}.jpg`, proof);
      ok(await sb.from("listings").update(patch).eq("id", id));
    },
    async addView(id) {
      await sb.rpc("increment_views", { listing_id: id });
    },
    async adminList(status) {
      let s = sb.from("listings").select("*");
      s = status === "payments" ? s.in("payment_status", ["awaiting", "submitted"]) : s.eq("status", status);
      const rows = ok(await s.order("created_at", { ascending: false }).limit(200)) as Row[];
      const out = rows.map(toListing);
      // Payment screenshots are private: give the admin a short-lived link.
      for (const l of out) {
        if (l.paymentProof && !l.paymentProof.startsWith("http")) {
          const { data } = await sb.storage.from("payment-proofs").createSignedUrl(l.paymentProof, 3600);
          l.paymentProof = data?.signedUrl || "";
        }
      }
      return out;
    },
    async setBatteryVerified(id, verified) {
      ok(await sb.from("listings").update({ battery_verified: verified }).eq("id", id));
    },
    async setStatus(id, status) {
      ok(await sb.from("listings").update({ status }).eq("id", id));
    },
    async verifyPayment(id) {
      const l = await this.byId(id);
      if (!l?.featuredDays) return;
      ok(await sb.from("listings").update({
        payment_status: "verified",
        featured_until: new Date(Date.now() + l.featuredDays * 86400000).toISOString(),
        status: l.status === "pending" ? "active" : l.status,
      }).eq("id", id));
    },
    async bulkCreate(rows) {
      const data = rows.map((r) => {
        const id = randomUUID();
        return { ...toRow(r), id, slug: makeSlug(r.title, r.city, id), status: "active" };
      });
      for (let i = 0; i < data.length; i += 500) ok(await sb.from("listings").insert(data.slice(i, i + 500)));
      return data.length;
    },
  };
}
