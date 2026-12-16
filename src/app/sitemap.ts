import type { MetadataRoute } from "next";
import { LIVE_CATEGORIES, SITE } from "@/lib/config";
import { getStore } from "@/lib/data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const u = (p: string) => `${SITE.url}${p}`;
  const pages: MetadataRoute.Sitemap = [
    { url: u("/"), changeFrequency: "daily", priority: 1 },
    ...LIVE_CATEGORIES.map((c) => ({ url: u(`/${c.slug}`), changeFrequency: "hourly" as const, priority: 0.9 })),
    { url: u("/price-calculator"), changeFrequency: "monthly", priority: 0.8 },
    { url: u("/post-ad"), changeFrequency: "monthly", priority: 0.5 },
    { url: u("/blog/electric-bike-price-pakistan-lithium-vs-lead-acid/"), changeFrequency: "monthly", priority: 0.7 },
    { url: u("/blog/ev-software-manufacturers-showrooms-dealers-pakistan/"), changeFrequency: "monthly", priority: 0.6 },
    { url: u("/ev-softwares/"), changeFrequency: "monthly", priority: 0.6 },
    { url: u("/ev-car-price-calculator/"), changeFrequency: "monthly", priority: 0.7 },
  ];
  const ads = [];
  try {
    for (const c of LIVE_CATEGORIES) {
      const r = await getStore().search({ category: c.slug, sort: "newest", perPage: 5000 });
      ads.push(...r.items.filter((l) => !l.sample));
    }
  } catch (e) {
    // A database outage must never break the build or the sitemap: list the fixed pages only.
    console.error("sitemap: could not load ads", e);
  }
  return [...pages, ...ads.map((l) => ({ url: u(`/ad/${l.slug}`), lastModified: l.createdAt, changeFrequency: "weekly" as const, priority: 0.7 }))];
}
