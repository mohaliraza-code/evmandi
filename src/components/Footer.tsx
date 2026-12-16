import { CATEGORIES } from "@/lib/config";
import type { Dict } from "@/lib/i18n";

export function Footer({ t }: { t: Dict }) {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="big">SAB BECH DO, <em>EV MANDI</em> PER!</div>
        <nav className="fnav" aria-label="Footer">
          {CATEGORIES.map((c) => <a key={c.slug} href={`/${c.slug}`}>{c.singular}</a>)}
          <a href="/blog/electric-bike-price-pakistan-lithium-vs-lead-acid/">{t.guides}</a>
          <a href="/ev-softwares/">{t.softwares}</a>
          <a href="/price-calculator">Used EV Price Calculator</a>
          <a href="/ev-car-price-calculator/">EV Car Price Calculator</a>
          <a href="/post-ad">{t.postAd}</a>
        </nav>
        <p>evmandi.com · © {new Date().getFullYear()} EV Mandi</p>
        <p className="credit">{t.poweredBy} <a href="https://eggroot.com" target="_blank" rel="noopener">Egg Root Ltd</a></p>
      </div>
    </footer>
  );
}
