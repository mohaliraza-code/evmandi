import { CATEGORIES } from "@/lib/config";
import { getStore } from "@/lib/data";
import { getDict } from "@/lib/i18n";
import { Shell } from "@/components/Shell";
import { ListingCard } from "@/components/ListingCard";
import { Icon } from "@/components/Icon";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { t, lang } = await getDict();
  const store = getStore();
  const [top, counts] = await Promise.all([store.featured(8), store.countByCategory()]);

  return (
    <Shell t={t} lang={lang}>
      <section className="hero">
        <div className="wrap">
          <span className="eyebrow"><i></i>{t.tagline}</span>
          <h1>{lang === "ur" ? <>Electric bike aur scooty <em>khareedain</em> aur bechain</> : <>Buy &amp; sell <em>electric</em> bikes &amp; scooty in Pakistan</>}</h1>
          <p className="sub">{t.heroSub}</p>
          <form className="search" action="/search" role="search">
            <Icon name="search" size={22} />
            <input name="q" type="search" placeholder={t.searchPlaceholder} aria-label={t.search} enterKeyHint="search" />
            <button className="btn" type="submit">{t.search}</button>
          </form>
          <div className="quick">
            <a href="/e-bikes?battery=lithium">Lithium e-bikes</a>
            <a href="/e-bikes?maxPrice=150000">Under Rs 1.5 lakh</a>
            <a href="/e-bikes?condition=used">Used e-bikes</a>
            <a href="/e-bikes?city=Lahore">Lahore</a>
            <a href="/e-bikes?city=Karachi">Karachi</a>
            <a href="/e-bikes?city=Islamabad">Islamabad</a>
          </div>
          <div className="stats">
            <div><b>150<em>+</em></b><span>{t.dealers}</span></div>
            <div><b>{CATEGORIES.length}</b><span>{t.categories}</span></div>
            <div><b>{t.free}</b><span>{t.freeAds}</span></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-h"><h2>{t.categories}</h2></div>
          <div className="cats">
            {CATEGORIES.map((c) => (
              <a key={c.slug} className={`cat${c.live ? "" : " soon"}`} href={`/${c.slug}`}>
                <img src={c.image} alt="" width={640} height={440} loading="lazy" decoding="async" />
                <div className="lbl">
                  <h3>{lang === "ur" ? c.nameUr : c.name}</h3>
                  <span className="n">{c.live ? `${counts[c.slug] || 0} ${t.ads}` : t.comingSoon}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-h">
            <div><span className="kicker">E-Bike &amp; E-Scooty</span><h2>{t.featured} &amp; {t.latest.toLowerCase()}</h2></div>
            <a href="/e-bikes">{t.viewAll} <Icon name="arrow" size={16} /></a>
          </div>
          <div className="grid">
            {top.map((l, i) => <ListingCard key={l.id} l={l} t={t} priority={i < 4} />)}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap stack" style={{ gap: 18 }}>
          <div className="sec-h"><h2>{t.howItWorks}</h2></div>
          <div className="how">
            <div><b>1</b><h3>{t.step1}</h3><p>{t.step1d}</p></div>
            <div><b>2</b><h3>{t.step2}</h3><p>{t.step2d}</p></div>
            <div><b>3</b><h3>{t.step3}</h3><p>{t.step3d}</p></div>
          </div>
          <div className="sellband">
            <div className="stack">
              <h2>{t.sellTitle}</h2>
              <p>{t.sellSub}</p>
            </div>
            <a className="btn lg" href="/post-ad"><Icon name="plus" size={20} /> {t.postAd}</a>
          </div>
          <div className="trust">
            <span>150+ dealers</span><span>MHIL</span><span>Okla Pakistan</span><span>Emetro</span><span>Crown Motor Company</span>
          </div>
        </div>
      </section>
    </Shell>
  );
}
