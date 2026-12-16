import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { after } from "next/server";
import { getCategory, SITE } from "@/lib/config";
import { getStore, isFeatured } from "@/lib/data";
import { getDict } from "@/lib/i18n";
import { ago, phoneIntl, priceFull, priceShort } from "@/lib/format";
import { Shell } from "@/components/Shell";
import { Gallery } from "@/components/Gallery";
import { BikeArt } from "@/components/BikeArt";
import { ListingCard } from "@/components/ListingCard";
import { RevealPhone } from "@/components/RevealPhone";
import { Icon, WhatsAppIcon } from "@/components/Icon";

type Props = { params: Promise<{ slug: string }> };

async function load(slug: string) {
  const l = await getStore().bySlug(slug);
  return l && (l.status === "active" || l.status === "sold") ? l : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = await load((await params).slug);
  if (!l) return {};
  const title = `${l.title} for sale in ${l.city}, ${priceShort(l.price)}`;
  return {
    title,
    description: `${l.condition === "new" ? "New" : "Used"} ${l.brand} ${l.model} electric ${l.title.toLowerCase().includes("scoot") ? "scooty" : "bike"} for sale in ${l.city} at ${priceFull(l.price)}. ${l.description.slice(0, 110)}`,
    alternates: { canonical: `/ad/${l.slug}` },
    openGraph: { title, images: l.images[0]?.startsWith("http") ? [l.images[0]] : undefined },
    robots: l.sample ? { index: false } : undefined,
  };
}

export default async function AdPage({ params }: Props) {
  const l = await load((await params).slug);
  if (!l) notFound();
  const { t, lang } = await getDict();
  const store = getStore();
  const cat = getCategory(l.category)!;
  const similar = (await store.search({ category: l.category, city: l.city, perPage: 5 })).items.filter((x) => x.id !== l.id).slice(0, 4);
  after(() => store.addView(l.id));

  const url = `${SITE.url}/ad/${l.slug}`;
  const wa = `https://wa.me/${phoneIntl(l.sellerPhone)}?text=${encodeURIComponent(`${t.waHello} ${l.title} (${priceShort(l.price)})\n${url}`)}`;
  const specs: [string, string | null][] = [
    [t.brand, l.brand], [t.model, l.model], [t.year, l.year ? String(l.year) : null],
    [t.condition, l.condition === "new" ? t.new : t.used], [t.battery, l.batteryType ? t[l.batteryType] : null],
    [t.batteryCapacity, l.batteryCapacity || null], [t.batteryHealth, l.batteryHealth ? `${l.batteryHealth}%${l.batteryVerified ? ` · ${t.batteryVerified}` : ""}` : null], [t.range, l.rangeKm ? `${l.rangeKm} km` : null],
    [t.topSpeed, l.topSpeed ? `${l.topSpeed} km/h` : null], [t.motor, l.motorWatts ? `${l.motorWatts} W` : null],
    [t.mileage, l.condition === "used" && l.mileageKm ? `${l.mileageKm.toLocaleString("en-PK")} km` : null],
    [t.location, [l.area, l.city].filter(Boolean).join(", ")],
  ];
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Product", name: l.title, brand: { "@type": "Brand", name: l.brand },
    image: l.images.filter((s) => s.startsWith("http")), description: l.description,
    itemCondition: l.condition === "new" ? "https://schema.org/NewCondition" : "https://schema.org/UsedCondition",
    offers: { "@type": "Offer", price: l.price, priceCurrency: "PKR", url, availability: l.status === "sold" ? "https://schema.org/SoldOut" : "https://schema.org/InStock", areaServed: l.city },
  };
  const masked = l.sellerPhone.slice(0, 4) + "-XXXXXXX";

  return (
    <Shell t={t} lang={lang} mobilebar>
      {!l.sample && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
      <div className="wrap">
        <div className="crumbs"><a href="/">{t.home}</a> / <a href={`/${cat.slug}`}>{cat.name}</a> / <a href={`/${cat.slug}?city=${encodeURIComponent(l.city)}`}>{l.city}</a></div>
        <div className="ad" style={{ marginTop: 14 }}>
          <div className="stack" style={{ gap: 16 }}>
            {l.images.length ? <Gallery images={l.images} title={l.title} /> : <div className="gallery"><div className="main"><BikeArt label={l.title} /></div></div>}
            <div className="panel stack">
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {isFeatured(l) && <span className="badge gold"><Icon name="star" size={12} /> {t.featured}</span>}
                {l.status === "sold" && <span className="badge gray">{t.sold}</span>}
                {l.sample && <span className="badge gray">{t.sample}</span>}
                {l.batteryHealth && l.batteryVerified ? <span className="badge" title={t.batteryVerifiedTip}><Icon name="shield" size={12} /> {t.batteryVerified} · {l.batteryHealth}%</span> : null}
              </div>
              <h1>{l.title}</h1>
              <div className="price">{priceFull(l.price)}</div>
              <div className="sub">
                <span><Icon name="pin" size={15} /> {[l.area, l.city].filter(Boolean).join(", ")}</span>
                <span><Icon name="clock" size={15} /> {t.postedIn} {ago(l.createdAt, t)}</span>
                <span><Icon name="eye" size={15} /> {l.views} {t.views}</span>
              </div>
            </div>
            <div className="panel stack">
              <h2 style={{ fontSize: "1.2rem" }}>{t.details}</h2>
              <dl className="specs">
                {specs.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
            {l.condition === "used" && l.status !== "sold" && (
              <div className="pricecheck">
                <div><b>{t.pcTitle}</b><p>{t.pcText}</p></div>
                <a className="btn sm dark" href={`/price-calculator?${new URLSearchParams({ price: String(l.price), ...(l.year ? { year: String(l.year) } : {}), ...(l.batteryType ? { battery: l.batteryType } : {}), ...(l.batteryHealth ? { health: String(l.batteryHealth) } : {}) })}`}>{t.pcBtn}</a>
              </div>
            )}
            {l.description && (
              <div className="panel stack">
                <h2 style={{ fontSize: "1.2rem" }}>{t.description}</h2>
                <p className="desc">{l.description}</p>
              </div>
            )}
          </div>

          <aside className="side">
            <div className="panel stack">
              <div className="seller">
                <div className="avatar">{l.sellerName.slice(0, 1).toUpperCase()}</div>
                <div>
                  <b>{l.sellerName}</b>
                  <small><Icon name={l.sellerType === "dealer" ? "store" : "user"} size={14} /> {l.sellerType === "dealer" ? t.dealer : t.individual}</small>
                </div>
              </div>
              {l.status !== "sold" && (
                <>
                  <a className="btn wa block lg" href={wa} target="_blank" rel="noopener"><WhatsAppIcon /> {t.chatWhatsapp}</a>
                  <RevealPhone masked={masked} encoded={Buffer.from(l.sellerPhone).toString("base64")} label={t.showNumber} callLabel={t.call} />
                </>
              )}
            </div>
            <div className="panel safety"><Icon name="shield" size={20} /><p>{t.safety}</p></div>
            <a className="hint" href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Report ad: ${url}`)}`} target="_blank" rel="noopener" style={{ textAlign: "center" }}>{t.report}</a>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="sec" style={{ paddingTop: 0 }}>
            <div className="sec-h"><h2>{t.similar}</h2></div>
            <div className="grid">{similar.map((s) => <ListingCard key={s.id} l={s} t={t} />)}</div>
          </section>
        )}
      </div>
      {l.status !== "sold" && (
        <div className="mobilebar">
          <a className="btn wa" href={wa} target="_blank" rel="noopener"><WhatsAppIcon /> WhatsApp</a>
          <a className="btn dark" href={`tel:${l.sellerPhone}`}><Icon name="phone" /> {t.call}</a>
        </div>
      )}
    </Shell>
  );
}
