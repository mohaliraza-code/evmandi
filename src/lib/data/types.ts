import type { BatteryType, CategorySlug, FeaturedDays } from "../config";

export type ListingStatus = "pending" | "active" | "rejected" | "sold";
export type PaymentStatus = "none" | "awaiting" | "submitted" | "verified";

export type Listing = {
  id: string;
  slug: string;
  category: CategorySlug;
  title: string;
  brand: string;
  model: string;
  year: number | null;
  condition: "new" | "used";
  price: number;
  city: string;
  area: string;
  batteryType: BatteryType | null;
  batteryCapacity: string;
  batteryHealth: number | null; // 1–100 %, as the seller says
  batteryVerified: boolean; // EV Mandi checked the battery health (set from admin)
  rangeKm: number | null;
  topSpeed: number | null;
  motorWatts: number | null;
  mileageKm: number | null;
  description: string;
  images: string[];
  sellerName: string;
  sellerPhone: string; // 03XXXXXXXXX
  sellerType: "individual" | "dealer";
  status: ListingStatus;
  featuredDays: FeaturedDays | null; // what the seller chose; null = free
  featuredUntil: string | null; // set when payment is verified
  paymentStatus: PaymentStatus;
  paymentRef: string;
  paymentProof: string;
  views: number;
  createdAt: string;
  sample?: boolean; // demo data only
};

export type NewListing = Omit<
  Listing,
  "id" | "slug" | "status" | "batteryVerified" | "featuredUntil" | "paymentStatus" | "paymentRef" | "paymentProof" | "views" | "createdAt" | "images"
>;

export type Sort = "featured" | "newest" | "price-asc" | "price-desc";

export type ListingQuery = {
  category?: CategorySlug;
  q?: string;
  city?: string;
  brand?: string;
  condition?: "new" | "used";
  battery?: BatteryType;
  minPrice?: number;
  maxPrice?: number;
  sort?: Sort;
  page?: number;
  perPage?: number;
};

export type Page<T> = { items: T[]; total: number; page: number; pages: number };

export interface Store {
  mode: "demo" | "supabase";
  search(q: ListingQuery): Promise<Page<Listing>>;
  featured(limit: number): Promise<Listing[]>;
  bySlug(slug: string): Promise<Listing | null>;
  byId(id: string): Promise<Listing | null>;
  countByCategory(): Promise<Record<string, number>>;
  create(input: NewListing, photos: File[]): Promise<Listing>;
  submitPayment(id: string, ref: string, proof: File | null): Promise<void>;
  addView(id: string): Promise<void>;
  // admin
  adminList(status: ListingStatus | "payments"): Promise<Listing[]>;
  setStatus(id: string, status: ListingStatus): Promise<void>;
  verifyPayment(id: string): Promise<void>;
  setBatteryVerified(id: string, verified: boolean): Promise<void>;
  bulkCreate(rows: NewListing[]): Promise<number>;
}

export const isFeatured = (l: Pick<Listing, "featuredUntil">) =>
  !!l.featuredUntil && new Date(l.featuredUntil).getTime() > Date.now();
