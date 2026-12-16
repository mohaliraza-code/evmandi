import { CATEGORIES } from "@/lib/config";
import type { Dict, Lang } from "@/lib/i18n";
import { setLang } from "@/app/actions";
import { Logo } from "./Logo";
import { Icon } from "./Icon";

export function Header({ t, lang, q = "" }: { t: Dict; lang: Lang; q?: string }) {
  return (
    <>
      <div className="strip"><div className="wrap"><b>{t.offer.split("·")[0]}</b>·{t.offer.split("·")[1]}</div></div>
      <header className="hdr">
        <div className="wrap">
          <Logo />
          <form className="search" action="/search" role="search">
            <Icon name="search" size={20} />
            <input name="q" type="search" defaultValue={q} placeholder={t.searchPlaceholder} aria-label={t.search} enterKeyHint="search" />
            <button className="btn sm" type="submit">{t.search}</button>
          </form>
          <div className="hdr-actions">
            <form action={setLang}>
              <input type="hidden" name="lang" value={lang === "ur" ? "en" : "ur"} />
              <button className="langbtn" type="submit" title="Language"><Icon name="globe" size={16} /> {t.language}</button>
            </form>
            <a className="btn" href="/post-ad"><Icon name="plus" size={18} /> <span>{t.postAd}</span></a>
          </div>
        </div>
        <nav className="catnav" aria-label={t.categories}>
          <div className="wrap">
            {CATEGORIES.map((c) => (
              <a key={c.slug} href={`/${c.slug}`} className={c.live ? "" : "soon"}>
                {lang === "ur" ? c.nameUr : c.name}
                {!c.live && <small>{t.comingSoon}</small>}
              </a>
            ))}
            <a href="/price-calculator">{t.priceCalc}</a>
            <a href="/blog/electric-bike-price-pakistan-lithium-vs-lead-acid/">{t.guides}</a>
          </div>
        </nav>
      </header>
    </>
  );
}
