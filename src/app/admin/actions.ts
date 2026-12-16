"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { BATTERY_TYPES, CITIES, getCategory, type BatteryType } from "@/lib/config";
import { getStore, type ListingStatus, type NewListing } from "@/lib/data";
import { adminPassword, login, requireAdmin } from "@/lib/admin";
import { parseCsv } from "@/lib/csv";

export async function adminLogin(_: string | null, f: FormData) {
  if (!adminPassword()) return "Admin is off: set ADMIN_PASSWORD in the server settings.";
  if (!(await login(String(f.get("password") || "")))) return "Wrong password.";
  redirect("/admin");
}

export async function adminLogout() {
  (await cookies()).delete({ name: "evm_admin", path: "/admin" });
  redirect("/admin/login");
}

export async function setStatus(f: FormData) {
  await requireAdmin();
  const status = String(f.get("status")) as ListingStatus;
  if (!["active", "rejected", "sold", "pending"].includes(status)) return;
  await getStore().setStatus(String(f.get("id")), status);
  revalidatePath("/", "layout");
}

export async function verifyPayment(f: FormData) {
  await requireAdmin();
  await getStore().verifyPayment(String(f.get("id")));
  revalidatePath("/", "layout");
}

export async function setBatteryVerified(f: FormData) {
  await requireAdmin();
  await getStore().setBatteryVerified(String(f.get("id")), f.get("verified") === "1");
  revalidatePath("/", "layout");
}

export type BulkResult = { ok?: number; errors?: string[] } | null;

/** CSV columns: category,title,brand,model,year,condition,price,city,area,battery_type,battery_capacity,battery_health,range_km,top_speed,motor_watts,description,seller_name,seller_phone,seller_type */
export async function bulkUpload(_: BulkResult, f: FormData): Promise<BulkResult> {
  await requireAdmin();
  const file = f.get("file");
  if (!(file instanceof File) || !file.size) return { errors: ["Choose a CSV file."] };
  const rows = parseCsv(await file.text());
  const head = rows.shift()?.map((h) => h.trim().toLowerCase()) || [];
  const errors: string[] = [];
  const out: NewListing[] = [];
  rows.forEach((cells, i) => {
    if (cells.every((c) => !c.trim())) return;
    const r = Object.fromEntries(head.map((h, j) => [h, (cells[j] || "").trim()]));
    const line = i + 2;
    const cat = getCategory(r.category || "e-bikes");
    const price = parseInt((r.price || "").replace(/[^0-9]/g, ""), 10);
    const phone = (r.seller_phone || "").replace(/[^0-9]/g, "").replace(/^92/, "0").replace(/^3/, "03");
    const n = (k: string) => { const v = parseInt((r[k] || "").replace(/[^0-9]/g, ""), 10); return Number.isFinite(v) && v > 0 ? v : null; };
    if (!cat) return errors.push(`Line ${line}: unknown category "${r.category}"`);
    if (!r.title || r.title.length < 5) return errors.push(`Line ${line}: title missing or too short`);
    if (!price) return errors.push(`Line ${line}: price missing`);
    if (!CITIES.includes(r.city)) return errors.push(`Line ${line}: city "${r.city}" not in the city list`);
    if (!/^03\d{9}$/.test(phone)) return errors.push(`Line ${line}: phone "${r.seller_phone}" is not a mobile number`);
    out.push({
      category: cat.slug, title: r.title.slice(0, 90), brand: r.brand || "", model: r.model || "", year: n("year"),
      condition: r.condition === "new" ? "new" : "used", price, city: r.city, area: r.area || "",
      batteryType: BATTERY_TYPES.includes(r.battery_type as BatteryType) ? (r.battery_type as BatteryType) : null,
      batteryCapacity: r.battery_capacity || "", batteryHealth: (() => { const h = n("battery_health"); return h && h <= 100 ? h : null; })(), rangeKm: n("range_km"), topSpeed: n("top_speed"), motorWatts: n("motor_watts"),
      mileageKm: n("mileage_km"), description: r.description || "", sellerName: r.seller_name || "Dealer", sellerPhone: phone,
      sellerType: r.seller_type === "individual" ? "individual" : "dealer", featuredDays: null,
    });
  });
  if (errors.length) return { errors: errors.slice(0, 50) };
  const ok = await getStore().bulkCreate(out);
  revalidatePath("/", "layout");
  return { ok };
}
