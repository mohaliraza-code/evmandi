import type { MetadataRoute } from "next";
import { LIVE_CATEGORIES, SITE } from "@/lib/config";
import { getStore } from "@/lib/data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const u = (p: string) => `${SITE.url}${p}`;
  const pages: MetadataRoute.Sitemap = [
    { url: u("/"), changeFrequency: "daily", priority: 1 },
    ...LIVE_CATEGORIES.map((c) => ({ url: u(`/${c.slug}`), changeFrequency: "hourly" as const, priority: 0.9 })),
    { url: u("/post-ad"), changeFrequency: "monthly", priority: 0.5 },
  ];
  const ads = [];
  for (const c of LIVE_CATEGORIES) {
    const r = await getStore().search({ category: c.slug, sort: "newest", perPage: 5000 });
    ads.push(...r.items.filter((l) => !l.sample));
  }
  return [...pages, ...ads.map((l) => ({ url: u(`/ad/${l.slug}`), lastModified: l.createdAt, changeFrequency: "weekly" as const, priority: 0.7 }))];
}
