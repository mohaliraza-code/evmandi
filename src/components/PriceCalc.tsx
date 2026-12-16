"use client";
import { useState } from "react";
import { CAR_MODELS, TYPICAL_NEW_PRICE, currentYear, estimate, verdict, type Battery, type Condition, type Kind } from "@/lib/valuation";

type Lang = "en" | "ur";
const L = {
  en: {
    bike: "E-Bike / Scooty", car: "EV Car", model: "Car model", other: "Other car (type the price)",
    newPrice: "Price when new", dontKnow: "Don't know? We use a typical new price for this battery type.",
    year: "Model year", battery: "Battery", health: "Battery health (optional)", healthHint: "Ask the dealer or check the battery app. Leave empty and we estimate it from age.",
    condition: "Condition", excellent: "Excellent", good: "Good", fair: "Fair", km: "Kilometres driven (optional)",
    asking: "Asking price (optional)", askingHint: "Checking an ad? Type its price to see if it's fair.",
    result: "Fair price estimate", range: "Most sellers ask between", estBattery: "Estimated battery health",
    low: "This price looks LOW. Good deal, but check the battery and papers.", fairV: "This price looks FAIR.", high: "This price looks HIGH. Try to bargain.",
    typical: "Using a typical new price. Type the real new price for a better answer.",
    note: "Estimate only, from Pakistani market prices (Dec 2026). Battery health and condition matter most, so always check the bike in person.",
    years: (n: number) => (n === 0 ? "this year" : n === 1 ? "1 year old" : `${n} years old`),
    lithium: "Lithium", "lead-acid": "Lead acid", graphene: "Graphene",
  },
  ur: {
    bike: "E-Bike / Scooty", car: "EV Car", model: "Car model", other: "Doosri car (qeemat likhein)",
    newPrice: "Nayi qeemat (jab khareedi)", dontKnow: "Maloom nahi? Hum is battery ki aam nayi qeemat lete hain.",
    year: "Model saal", battery: "Battery", health: "Battery health (zaroori nahi)", healthHint: "Dealer se poochein ya battery app dekhein. Khali chhorein to hum umar se andaza lagate hain.",
    condition: "Halat", excellent: "Behtareen", good: "Achi", fair: "Theek", km: "Kitne km chali (zaroori nahi)",
    asking: "Mangi gayi qeemat (zaroori nahi)", askingHint: "Koi ad dekh rahe hain? Uski qeemat likhein.",
    result: "Munasib qeemat ka andaza", range: "Zyada tar log itni qeemat mangte hain", estBattery: "Battery health ka andaza",
    low: "Yeh qeemat KAM lagti hai. Acha deal hai, lekin battery aur kaghzat check karein.", fairV: "Yeh qeemat MUNASIB hai.", high: "Yeh qeemat ZYADA lagti hai. Bargain karein.",
    typical: "Aam nayi qeemat se andaza. Behtar jawab ke liye asal nayi qeemat likhein.",
    note: "Sirf andaza hai, Pakistani market ki qeematon se (Dec 2026). Battery aur halat sab se ahem hain, is liye bike khud dekh kar check karein.",
    years: (n: number) => (n === 0 ? "is saal" : `${n} saal purani`),
    lithium: "Lithium", "lead-acid": "Lead acid", graphene: "Graphene",
  },
};

const rs = (n: number) => "Rs " + n.toLocaleString("en-PK");
const num = (s: string) => Number(s.replace(/[^0-9]/g, "")) || 0;

export function PriceCalc({ lang, init }: { lang: Lang; init?: { kind?: Kind; year?: number; battery?: Battery; asking?: number; health?: number } }) {
  const t = L[lang];
  const [kind, setKind] = useState<Kind>(init?.kind || "bike");
  const [newPrice, setNewPrice] = useState(kind === "car" ? CAR_MODELS[1].price.toLocaleString("en-PK") : "");
  const [year, setYear] = useState(String(init?.year || currentYear() - 1));
  const [battery, setBattery] = useState<Battery>(init?.battery || "lithium");
  const [health, setHealth] = useState(init?.health ? String(init.health) : "");
  const [condition, setCondition] = useState<Condition>("good");
  const [km, setKm] = useState("");
  const [asking, setAsking] = useState(init?.asking ? init.asking.toLocaleString("en-PK") : "");

  const np = num(newPrice) || (kind === "bike" ? TYPICAL_NEW_PRICE[battery] : 0);
  const v = estimate({ kind, newPrice: np, year: num(year), battery: kind === "car" ? "lithium" : battery, batteryHealth: num(health) || undefined, condition, km: num(km) || undefined });
  const ask = num(asking);
  const vd = v && ask ? verdict(ask, v) : null;

  const switchKind = (k: Kind) => {
    setKind(k);
    setNewPrice(k === "car" ? CAR_MODELS[1].price.toLocaleString("en-PK") : "");
  };

  return (
    <div className="calc">
      <div className="calc-form">
        <div className="seg" role="tablist">
          {(["bike", "car"] as Kind[]).map((k) => (
            <button key={k} type="button" role="tab" aria-selected={kind === k} className={kind === k ? "on" : ""} onClick={() => switchKind(k)}>{t[k]}</button>
          ))}
        </div>

        {kind === "car" && (
          <div className="field">
            <label htmlFor="pc-model">{t.model}</label>
            <select id="pc-model" className="input" defaultValue={CAR_MODELS[1].price} onChange={(e) => setNewPrice(e.target.value ? Number(e.target.value).toLocaleString("en-PK") : "")}>
              {CAR_MODELS.map((m) => <option key={m.name} value={m.price}>{m.name}</option>)}
              <option value="">{t.other}</option>
            </select>
          </div>
        )}

        <div className="formgrid two">
          <div className="field">
            <label htmlFor="pc-new">{t.newPrice}</label>
            <input id="pc-new" className="input" inputMode="numeric" value={newPrice} onChange={(e) => setNewPrice(e.target.value)}
              placeholder={kind === "bike" ? TYPICAL_NEW_PRICE[battery].toLocaleString("en-PK") : ""} />
            {kind === "bike" && <small className="hint">{t.dontKnow}</small>}
          </div>
          <div className="field">
            <label htmlFor="pc-year">{t.year}</label>
            <input id="pc-year" className="input" inputMode="numeric" value={year} onChange={(e) => setYear(e.target.value)} maxLength={4} />
          </div>
          {kind === "bike" && (
            <div className="field">
              <label htmlFor="pc-bat">{t.battery}</label>
              <select id="pc-bat" className="input" value={battery} onChange={(e) => setBattery(e.target.value as Battery)}>
                {(["lithium", "lead-acid", "graphene"] as Battery[]).map((b) => <option key={b} value={b}>{t[b]}</option>)}
              </select>
            </div>
          )}
          <div className="field">
            <label htmlFor="pc-health">{t.health}</label>
            <input id="pc-health" className="input" inputMode="numeric" value={health} onChange={(e) => setHealth(e.target.value)} placeholder="80 %" maxLength={3} />
          </div>
          <div className="field">
            <label htmlFor="pc-cond">{t.condition}</label>
            <select id="pc-cond" className="input" value={condition} onChange={(e) => setCondition(e.target.value as Condition)}>
              {(["excellent", "good", "fair"] as Condition[]).map((c) => <option key={c} value={c}>{t[c]}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="pc-km">{t.km}</label>
            <input id="pc-km" className="input" inputMode="numeric" value={km} onChange={(e) => setKm(e.target.value)} placeholder="8,000" />
          </div>
        </div>
        <small className="hint">{t.healthHint}</small>

        <div className="field" style={{ marginTop: 14 }}>
          <label htmlFor="pc-ask">{t.asking}</label>
          <input id="pc-ask" className="input" inputMode="numeric" value={asking} onChange={(e) => setAsking(e.target.value)} placeholder="190,000" />
          <small className="hint">{t.askingHint}</small>
        </div>
      </div>

      <div className="calc-result" aria-live="polite">
        <span className="lbl">{t.result}</span>
        {v ? (
          <>
            <b className="big">{rs(v.fair)}</b>
            <p>{t.range}<br /><b>{rs(v.low)} – {rs(v.high)}</b></p>
            <p className="muted">{t.years(v.age)} · {t.estBattery}: {v.batteryHealth}%</p>
            {vd && <p className={`verdict v-${vd}`}>{vd === "low" ? t.low : vd === "high" ? t.high : t.fairV}</p>}
            {kind === "bike" && !num(newPrice) && <p className="muted">{t.typical}</p>}
          </>
        ) : (
          <b className="big">–</b>
        )}
        <p className="note">{t.note}</p>
      </div>
    </div>
  );
}
