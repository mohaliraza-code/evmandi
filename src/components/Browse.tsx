import { BATTERY_TYPES, BRANDS, CITIES, type Category } from "@/lib/config";
import type { Listing, ListingQuery, Page } from "@/lib/data/types";
import type { Dict } from "@/lib/i18n";
import { withParams } from "@/lib/query";
import { ListingCard } from "./ListingCard";
import { Icon } from "./Icon";

export function Browse({ t, base, q, page, category, title, intro }: {
  t: Dict; base: string; q: ListingQuery; page: Page<Listing>; category?: Category; title: string; intro?: string;
}) {
  const brands = BRANDS[category?.slug || "e-bikes"];
  const active = !!(q.city || q.brand || q.condition || q.battery || q.minPrice || q.maxPrice || q.q);
  return (
    <div className="wrap">
      <div className="crumbs"><a href="/">{t.home}</a> / {title}</div>
      <div className="browse-h">
        <div>
          <h1>{title}</h1>
          {intro && <p>{intro}</p>}
        </div>
      </div>
      <div className="browse">
        <form className="filters" action={base}>
          <details open>
            <summary><Icon name="filter" /> {t.filters}</summary>
            <div className="fbody">
              {q.q && <input type="hidden" name="q" value={q.q} />}
              <div className="field">
                <label htmlFor="f-city">{t.city}</label>
                <select id="f-city" className="input" name="city" defaultValue={q.city || ""}>
                  <option value="">{t.allCities}</option>
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-brand">{t.brand}</label>
                <select id="f-brand" className="input" name="brand" defaultValue={q.brand || ""}>
                  <option value="">{t.allBrands}</option>
                  {brands.map((b) => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div className="field">
                <span>{t.price} (Rs)</span>
                <div className="row2">
                  <input className="input" name="minPrice" inputMode="numeric" placeholder={t.min} defaultValue={q.minPrice || ""} aria-label={`${t.price} ${t.min}`} />
                  <input className="input" name="maxPrice" inputMode="numeric" placeholder={t.max} defaultValue={q.maxPrice || ""} aria-label={`${t.price} ${t.max}`} />
                </div>
              </div>
              <div className="field">
                <span>{t.condition}</span>
                <div className="seg">
                  {[["", t.any], ["new", t.new], ["used", t.used]].map(([v, l]) => (
                    <label key={v}><input type="radio" name="condition" value={v} defaultChecked={(q.condition || "") === v} /><span>{l}</span></label>
                  ))}
                </div>
              </div>
              <div className="field">
                <span>{t.battery}</span>
                <div className="seg">
                  <label><input type="radio" name="battery" value="" defaultChecked={!q.battery} /><span>{t.any}</span></label>
                  {BATTERY_TYPES.map((b) => (
                    <label key={b}><input type="radio" name="battery" value={b} defaultChecked={q.battery === b} /><span>{t[b]}</span></label>
                  ))}
                </div>
              </div>
              <input type="hidden" name="sort" value={q.sort} />
              <button className="btn block" type="submit">{t.apply}</button>
              {active && <a className="btn ghost block" href={base}>{t.clearFilters}</a>}
            </div>
          </details>
        </form>

        <div>
          <div className="toolbar">
            <span className="count">{page.total} {t.results}</span>
            <nav className="seg" aria-label={t.sort}>
              {([["featured", t.sortFeatured], ["newest", t.sortNewest], ["price-asc", t.sortLow], ["price-desc", t.sortHigh]] as const).map(([v, l]) => (
                <a key={v} href={withParams(base, q, { sort: v === "featured" ? undefined : v, page: undefined })}>
                  <span className={q.sort === v ? "on" : undefined}>{l}</span>
                </a>
              ))}
            </nav>
          </div>
          {page.items.length ? (
            <div className="grid">{page.items.map((l, i) => <ListingCard key={l.id} l={l} t={t} priority={i < 3} />)}</div>
          ) : (
            <div className="empty">
              <Icon name="search" size={36} />
              <p>{t.noResults}</p>
              {active && <a className="btn ghost" href={base}>{t.clearFilters}</a>}
              <a className="btn" href="/post-ad">{t.postAd}</a>
            </div>
          )}
          {page.pages > 1 && (
            <nav className="pager" aria-label="Pages">
              {page.page > 1 && <a className="btn ghost sm" href={withParams(base, q, { page: page.page - 1 })}>{t.prev}</a>}
              <span>{page.page} / {page.pages}</span>
              {page.page < page.pages && <a className="btn ghost sm" href={withParams(base, q, { page: page.page + 1 })}>{t.next}</a>}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
