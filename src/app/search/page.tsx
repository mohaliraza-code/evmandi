import type { Metadata } from "next";
import { getStore } from "@/lib/data";
import { getDict } from "@/lib/i18n";
import { LIVE_CATEGORIES } from "@/lib/config";
import { parseQuery, type SP } from "@/lib/query";
import { Shell } from "@/components/Shell";
import { Browse } from "@/components/Browse";

export const metadata: Metadata = { title: "Search", robots: { index: false, follow: true } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<SP> }) {
  const { t, lang } = await getDict();
  const q = parseQuery(await searchParams);
  // Only live categories are searchable.
  const page = LIVE_CATEGORIES.length === 1 ? await getStore().search({ ...q, category: LIVE_CATEGORIES[0].slug }) : await getStore().search(q);
  const title = q.q ? `“${q.q}”` : t.search;
  return (
    <Shell t={t} lang={lang} q={q.q}>
      <Browse t={t} base="/search" q={q} page={page} title={title} />
    </Shell>
  );
}
