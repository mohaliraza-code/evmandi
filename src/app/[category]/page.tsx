import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategory, waLink } from "@/lib/config";
import { getStore } from "@/lib/data";
import { getDict } from "@/lib/i18n";
import { parseQuery, type SP } from "@/lib/query";
import { Shell } from "@/components/Shell";
import { Browse } from "@/components/Browse";
import { WhatsAppIcon } from "@/components/Icon";

export const dynamicParams = false;
export const generateStaticParams = () => CATEGORIES.map((c) => ({ category: c.slug }));

const SEO: Record<string, { title: string; description: string }> = {
  "e-bikes": {
    title: "Electric Bikes for Sale in Pakistan: New & Used E-Bike Prices",
    description: "Buy and sell electric bikes in Pakistan. Compare new and used e-bike prices from Jolta, Evee, Metro, Yadea, Vlektra and more in Lahore, Karachi, Islamabad and every city.",
  },
  "e-scooty": { title: "Electric Scooty for Sale in Pakistan", description: "Electric scooty prices in Pakistan, new and used. Coming soon on EV Mandi." },
  "e-cars": { title: "EV Cars for Sale in Pakistan", description: "Electric car prices in Pakistan, new and used. Coming soon on EV Mandi." },
  "spare-parts": { title: "EV Spare Parts in Pakistan: Batteries, Chargers, Controllers", description: "Electric bike and EV spare parts in Pakistan. Coming soon on EV Mandi." },
};

type Props = { params: Promise<{ category: string }>; searchParams: Promise<SP> };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { category } = await params;
  const sp = await searchParams;
  const seo = SEO[category];
  const city = typeof sp.city === "string" ? sp.city : "";
  return {
    title: city ? seo.title.replace("in Pakistan", `in ${city}`) : seo.title,
    description: seo.description,
    alternates: { canonical: city ? `/${category}?city=${encodeURIComponent(city)}` : `/${category}` },
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();
  const { t, lang } = await getDict();
  const name = lang === "ur" ? cat.nameUr : cat.name;

  if (!cat.live) {
    return (
      <Shell t={t} lang={lang}>
        <div className="wrap">
          <div className="soonbox">
            <span className="eyebrow"><i></i>{t.comingSoon}{cat.opens ? ` · ${cat.opens}` : ""}</span>
            <h1>{name}</h1>
            <p>{t.soonText}</p>
            <div className="quick" style={{ gap: 10 }}>
              <a className="btn" href="/e-bikes">E-Bikes</a>
              <a className="btn wa" href={waLink(`Please tell me when ${cat.name} open on EV Mandi`)} target="_blank" rel="noopener"><WhatsAppIcon /> {t.getUpdates}</a>
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  const q = parseQuery(await searchParams, cat.slug);
  const page = await getStore().search(q);
  const title = q.city ? `${name} in ${q.city}` : `${name} in Pakistan`;
  return (
    <Shell t={t} lang={lang}>
      <Browse t={t} base={`/${cat.slug}`} q={q} page={page} category={cat} title={title} />
    </Shell>
  );
}
