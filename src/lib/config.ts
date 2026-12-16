export const SITE = {
  name: "EV Mandi",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://evmandi.com",
  whatsapp: "923288044440", // 92 + number without the first 0
  launchDate: "2027-01-28",
};

export type CategorySlug = "e-bikes" | "e-scooty" | "e-cars" | "spare-parts";

export type Category = {
  slug: CategorySlug;
  name: string;
  nameUr: string;
  singular: string;
  live: boolean;
  opens: string; // optional date shown on "coming soon" categories, e.g. "4 Jan 2027"
  image: string;
  /** Featured prices in rupees for 7 / 15 / 30 days */
  featured: Record<FeaturedDays, number>;
};

export type FeaturedDays = 7 | 15 | 30;
export const FEATURED_DAYS: FeaturedDays[] = [7, 15, 30];

const SMALL: Record<FeaturedDays, number> = { 7: 299, 15: 499, 30: 899 };
const CAR: Record<FeaturedDays, number> = { 7: 1529, 15: 2299, 30: 3099 };

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&h=440&q=75`;

// Turn a category on by setting live: true. Order is the launch order.
export const CATEGORIES: Category[] = [
  { slug: "e-bikes", name: "Electric Bikes", nameUr: "Electric Bikes", singular: "E-Bike", live: true, opens: "", image: img("photo-1618987688327-dc0b28888fe4"), featured: SMALL },
  { slug: "e-scooty", name: "Electric Scooty", nameUr: "Electric Scooty", singular: "E-Scooty", live: false, opens: "", image: img("photo-1586868224911-ee2d89558c54"), featured: SMALL },
  { slug: "e-cars", name: "EV Cars", nameUr: "EV Cars", singular: "EV Car", live: false, opens: "", image: img("photo-1593941707882-a5bba14938c7"), featured: CAR },
  { slug: "spare-parts", name: "Spare Parts", nameUr: "Spare Parts", singular: "Spare Part", live: false, opens: "", image: img("photo-1592318348310-f31b61a931c8"), featured: SMALL },
];

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const LIVE_CATEGORIES = CATEGORIES.filter((c) => c.live);

export const CITIES = [
  "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Quetta",
  "Gujranwala", "Sialkot", "Hyderabad", "Bahawalpur", "Sargodha", "Sukkur", "Abbottabad", "Mardan",
  "Sahiwal", "Okara", "Rahim Yar Khan", "Gujrat", "Sheikhupura", "Jhelum", "Dera Ghazi Khan", "Larkana",
];

export const BRANDS: Record<CategorySlug, string[]> = {
  "e-bikes": ["Jolta", "Evee", "Metro", "Yadea", "Vlektra", "Okla", "MHIL", "Crown", "Emetro", "Road Prince", "United", "Other"],
  "e-scooty": ["Evee", "Yadea", "Jolta", "Metro", "Okla", "Emetro", "Other"],
  "e-cars": ["BYD", "MG", "Honri", "Deepal", "Changan", "Hyundai", "Audi", "Other"],
  "spare-parts": ["Battery", "Charger", "Controller", "Motor", "Tyres", "Other"],
};

export const BATTERY_TYPES = ["lithium", "lead-acid", "graphene"] as const;
export type BatteryType = (typeof BATTERY_TYPES)[number];

export const PAYMENT = {
  jazzcash: process.env.JAZZCASH_NUMBER || "",
  easypaisa: process.env.EASYPAISA_NUMBER || "0300-4451116",
  title: process.env.PAYMENT_ACCOUNT_TITLE || "Muhammad Ali Raza",
};

export const waLink = (text: string, phone = SITE.whatsapp) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
