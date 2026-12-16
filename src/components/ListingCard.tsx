import type { Listing } from "@/lib/data/types";
import { isFeatured } from "@/lib/data/types";
import type { Dict } from "@/lib/i18n";
import { ago, priceShort } from "@/lib/format";
import { BikeArt } from "./BikeArt";
import { Icon } from "./Icon";

export function ListingCard({ l, t, priority }: { l: Listing; t: Dict; priority?: boolean }) {
  const feat = isFeatured(l);
  return (
    <a className={`card${feat ? " is-feat" : ""}`} href={`/ad/${l.slug}`}>
      <div className="ph">
        {l.images[0] ? (
          <img src={l.images[0]} alt={l.title} width={640} height={440} loading={priority ? "eager" : "lazy"} decoding="async" />
        ) : (
          <BikeArt label={l.title} />
        )}
        <div className="tags">
          {feat && <span className="tag feat"><Icon name="star" size={12} /> {t.featured}</span>}
          {l.sample && <span className="tag">{t.sample}</span>}
          {l.images.length > 1 && <span className="tag count"><Icon name="camera" size={12} /> {l.images.length}</span>}
        </div>
      </div>
      <div className="body">
        <div className="price">{priceShort(l.price)}</div>
        <h3>{l.title}</h3>
        <ul className="chips">
          {l.year && <li>{l.year}</li>}
          <li>{l.condition === "new" ? t.new : t.used}</li>
          {l.batteryType && <li>{t[l.batteryType]}</li>}
          {l.batteryHealth ? <li className={l.batteryVerified ? "ok" : ""} title={l.batteryVerified ? t.batteryVerifiedTip : undefined}>{l.batteryVerified && <Icon name="shield" size={12} />} {l.batteryHealth}%</li> : null}
          {l.rangeKm ? <li>{l.rangeKm} km</li> : null}
        </ul>
        <div className="meta">
          <span><Icon name="pin" size={14} /> {l.city}</span>
          <span>{ago(l.createdAt, t)}</span>
        </div>
      </div>
    </a>
  );
}
