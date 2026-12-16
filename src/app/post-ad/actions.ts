"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { BATTERY_TYPES, CITIES, FEATURED_DAYS, getCategory, type BatteryType, type FeaturedDays } from "@/lib/config";
import { getStore, type NewListing } from "@/lib/data";

const health = (n: number | null) => (n && n >= 1 && n <= 100 ? n : null);

export type PostState = { error?: string; field?: string } | null;

const str = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);
const int = (f: FormData, k: string) => {
  const n = parseInt(str(f, k).replace(/[^0-9]/g, ""), 10);
  return Number.isFinite(n) && n > 0 ? n : null;
};
const MAX_PHOTO = 1.5 * 1024 * 1024;

function photosFrom(f: FormData, key: string, max: number, maxSize = MAX_PHOTO) {
  return f.getAll(key).filter((x): x is File => x instanceof File && x.size > 0 && x.size <= maxSize && x.type.startsWith("image/")).slice(0, max);
}

export async function createAd(_prev: PostState, f: FormData): Promise<PostState> {
  if (str(f, "website")) return { error: "Spam check failed." }; // honeypot
  const cat = getCategory(str(f, "category"));
  if (!cat?.live) return { error: "This category is not open yet.", field: "category" };

  const title = str(f, "title", 90);
  const price = int(f, "price");
  const city = str(f, "city");
  const phone = str(f, "phone").replace(/[^0-9]/g, "").replace(/^92/, "0");
  const name = str(f, "name", 60);
  if (title.length < 5) return { error: "Title is too short.", field: "title" };
  if (!price || price < 1000 || price > 500000000) return { error: "Enter a valid price.", field: "price" };
  if (!CITIES.includes(city)) return { error: "Choose your city.", field: "city" };
  if (!/^03\d{9}$/.test(phone)) return { error: "Enter a mobile number like 03001234567.", field: "phone" };
  if (name.length < 2) return { error: "Enter your name.", field: "name" };

  const battery = str(f, "batteryType") as BatteryType;
  const daysRaw = Number(str(f, "featuredDays")) as FeaturedDays;
  const input: NewListing = {
    category: cat.slug,
    title,
    brand: str(f, "brand", 40),
    model: str(f, "model", 40),
    year: int(f, "year"),
    condition: str(f, "condition") === "new" ? "new" : "used",
    price,
    city,
    area: str(f, "area", 60),
    batteryType: BATTERY_TYPES.includes(battery) ? battery : null,
    batteryCapacity: str(f, "batteryCapacity", 30),
    batteryHealth: health(int(f, "batteryHealth")),
    rangeKm: int(f, "rangeKm"),
    topSpeed: int(f, "topSpeed"),
    motorWatts: int(f, "motorWatts"),
    mileageKm: int(f, "mileageKm"),
    description: str(f, "description", 3000),
    sellerName: name,
    sellerPhone: phone,
    sellerType: str(f, "sellerType") === "dealer" ? "dealer" : "individual",
    featuredDays: FEATURED_DAYS.includes(daysRaw) ? daysRaw : null,
  };

  let id: string;
  try {
    id = (await getStore().create(input, photosFrom(f, "photos", 8))).id;
  } catch (e) {
    console.error("createAd failed", e);
    return { error: "Something went wrong. Please try again." };
  }
  revalidatePath("/admin");
  redirect(`/post-ad/done/${id}`);
}

export async function submitPayment(_prev: PostState, f: FormData): Promise<PostState> {
  const id = str(f, "id", 40);
  const ref = str(f, "ref", 40);
  const proof = photosFrom(f, "proof", 1, 3.5 * 1024 * 1024)[0] ?? null;
  if (!ref && !proof) return { error: "Add the transaction ID or a screenshot." };
  const l = await getStore().byId(id);
  if (!l || !l.featuredDays) return { error: "Ad not found." };
  await getStore().submitPayment(id, ref, proof);
  revalidatePath(`/post-ad/done/${id}`);
  return null;
}
