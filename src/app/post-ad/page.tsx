import type { Metadata } from "next";
import { BRANDS, CITIES, LIVE_CATEGORIES } from "@/lib/config";
import { getDict } from "@/lib/i18n";
import { Shell } from "@/components/Shell";
import { PostAdForm } from "./PostAdForm";

export const metadata: Metadata = { title: "Post a FREE Ad: Sell your electric bike or scooty", alternates: { canonical: "/post-ad" } };

export default async function PostAdPage() {
  const { t, lang } = await getDict();
  const cats = LIVE_CATEGORIES.map((c) => ({ slug: c.slug, name: c.name, featured: c.featured, brands: BRANDS[c.slug] }));
  return (
    <Shell t={t} lang={lang}>
      <div className="wrap">
        <div className="post">
          <div className="stack" style={{ gap: 4 }}>
            <h1>{t.pTitle}</h1>
            <p className="hint" style={{ fontSize: "1rem" }}>{t.pSub}</p>
          </div>
          <PostAdForm t={t} cats={cats} cities={CITIES} />
        </div>
      </div>
    </Shell>
  );
}
