"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n";
import { createAd, type PostState } from "./actions";
import { TYPICAL_NEW_PRICE, estimate, type Battery } from "@/lib/valuation";

type Cat = { slug: string; name: string; featured: Record<number, number>; brands: string[] };
type Photo = { file: File; url: string };

const MAX_PHOTOS = 8;

/** Resize to max 1600px and re-encode as JPEG in the browser. A 5 MB phone photo becomes ~250 KB. */
async function compress(file: File): Promise<File> {
  const bmp = await createImageBitmap(file).catch(() => null);
  if (!bmp) return file;
  const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  const blob: Blob | null = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.8));
  return blob ? new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file;
}

export function PostAdForm({ t, cats, cities }: { t: Dict; cats: Cat[]; cities: string[] }) {
  const [state, action, pending] = useActionState<PostState, FormData>(createAd, null);
  const [step, setStep] = useState(0);
  const [cat, setCat] = useState(cats[0]);
  const [condition, setCondition] = useState<"new" | "used">("used");
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [busy, setBusy] = useState(false);
  const [plan, setPlan] = useState<"free" | "featured">("free");
  const [days, setDays] = useState(15);
  const formRef = useRef<HTMLFormElement>(null);
  const stepRefs = useRef<(HTMLFieldSetElement | null)[]>([]);

  const steps = [t.pStepDetails, t.pStepPhotos, t.pStepContact, t.pStepPublish];

  // A server-side error sends the seller back to the step with that field.
  useEffect(() => {
    if (!state?.field) return;
    const el = formRef.current?.elements.namedItem(state.field) as HTMLElement | null;
    const idx = stepRefs.current.findIndex((s) => s && el && s.contains(el));
    if (idx >= 0) setStep(idx);
    setTimeout(() => el?.focus(), 50);
  }, [state]);

  useEffect(() => () => photos.forEach((p) => URL.revokeObjectURL(p.url)), []); // eslint-disable-line react-hooks/exhaustive-deps

  function valid(i: number) {
    const fs = stepRefs.current[i];
    if (!fs) return true;
    for (const el of Array.from(fs.querySelectorAll<HTMLInputElement>("input,select,textarea"))) {
      if (!el.checkValidity()) {
        el.reportValidity();
        return false;
      }
    }
    return true;
  }
  const go = (i: number) => {
    if (i > step && !valid(step)) return;
    setStep(i);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  async function addFiles(list: FileList | null) {
    if (!list?.length) return;
    setBusy(true);
    const room = MAX_PHOTOS - photos.length;
    const files = await Promise.all(Array.from(list).filter((f) => f.type.startsWith("image/")).slice(0, room).map(compress));
    setPhotos((p) => [...p, ...files.map((file) => ({ file, url: URL.createObjectURL(file) }))]);
    setBusy(false);
  }

  function submit(fd: FormData) {
    fd.delete("photos");
    photos.forEach((p) => fd.append("photos", p.file));
    fd.set("featuredDays", plan === "featured" ? String(days) : "");
    action(fd);
  }

  const price = (n: number) => `Rs ${n.toLocaleString("en-PK")}`;

  return (
    <form ref={formRef} action={submit} noValidate={false}>
      <ol className="steps" style={{ padding: 0, margin: "0 0 18px" }}>
        {steps.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined} className={i < step ? "done" : undefined}>{s}</li>
        ))}
      </ol>

      {state?.error && <p className="notice err" role="alert" style={{ marginBottom: 14 }}>{state.error}</p>}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="sr" aria-hidden="true" />

      {/* 1. Details */}
      <fieldset ref={(el) => { stepRefs.current[0] = el; }} hidden={step !== 0} className="panel formgrid" style={{ border: 0 }}>
        {cats.length > 1 && (
          <div className="field">
            <label htmlFor="category">{t.pCategory}</label>
            <select id="category" name="category" className="input" value={cat.slug} onChange={(e) => setCat(cats.find((c) => c.slug === e.target.value)!)}>
              {cats.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </div>
        )}
        {cats.length === 1 && <input type="hidden" name="category" value={cat.slug} />}
        <div className="field">
          <span>{t.condition}</span>
          <div className="seg">
            {(["used", "new"] as const).map((c) => (
              <label key={c}><input type="radio" name="condition" value={c} checked={condition === c} onChange={() => setCondition(c)} /><span>{c === "new" ? t.new : t.used}</span></label>
            ))}
          </div>
        </div>
        <div className="formgrid two">
          <div className="field">
            <label htmlFor="brand">{t.brand}</label>
            <select id="brand" name="brand" className="input" required defaultValue="">
              <option value="" disabled>—</option>
              {cat.brands.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="model">{t.model}</label>
            <input id="model" name="model" className="input" maxLength={40} placeholder="JE-70D" />
          </div>
        </div>
        <div className="field">
          <label htmlFor="title">{t.pAdTitle}</label>
          <input id="title" name="title" className="input" required minLength={5} maxLength={90} placeholder={t.pAdTitleHint} />
        </div>
        <div className="formgrid two">
          <div className="field">
            <label htmlFor="price">{t.pPrice}</label>
            <input id="price" name="price" className="input" required inputMode="numeric" pattern="[0-9,]{4,12}" placeholder="185000" />
          </div>
          <div className="field">
            <label htmlFor="year">{t.year}</label>
            <input id="year" name="year" className="input" inputMode="numeric" pattern="20[0-9]{2}" placeholder="2025" />
          </div>
          <div className="field">
            <label htmlFor="batteryType">{t.battery}</label>
            <select id="batteryType" name="batteryType" className="input" defaultValue="lithium">
              <option value="lithium">{t.lithium}</option>
              <option value="lead-acid">{t["lead-acid"]}</option>
              <option value="graphene">{t.graphene}</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="batteryCapacity">{t.batteryCapacity}</label>
            <input id="batteryCapacity" name="batteryCapacity" className="input" maxLength={30} placeholder="72V 32Ah" />
          </div>
          {condition === "used" && (
            <div className="field">
              <label htmlFor="batteryHealth">{t.batteryHealth}</label>
              <input id="batteryHealth" name="batteryHealth" className="input" inputMode="numeric" pattern="[0-9]{1,3}" placeholder="85" />
              <small className="hint">{t.batteryHealthHint}</small>
            </div>
          )}
          <div className="field">
            <label htmlFor="rangeKm">{t.range} (km)</label>
            <input id="rangeKm" name="rangeKm" className="input" inputMode="numeric" pattern="[0-9]{1,4}" placeholder="80" />
          </div>
          <div className="field">
            <label htmlFor="topSpeed">{t.topSpeed} (km/h)</label>
            <input id="topSpeed" name="topSpeed" className="input" inputMode="numeric" pattern="[0-9]{1,3}" placeholder="55" />
          </div>
          <div className="field">
            <label htmlFor="motorWatts">{t.motor} (W)</label>
            <input id="motorWatts" name="motorWatts" className="input" inputMode="numeric" pattern="[0-9]{2,5}" placeholder="1500" />
          </div>
          {condition === "used" && (
            <div className="field">
              <label htmlFor="mileageKm">{t.mileage} (km)</label>
              <input id="mileageKm" name="mileageKm" className="input" inputMode="numeric" pattern="[0-9,]{1,7}" placeholder="5000" />
            </div>
          )}
        </div>
        {condition === "used" && <FairPrice t={t} />}
        <div className="field">
          <label htmlFor="description">{t.pDesc}</label>
          <textarea id="description" name="description" className="input" maxLength={3000} placeholder={t.pDescHint} />
        </div>
        <div className="navbtns"><span /><button className="btn" type="button" onClick={() => go(1)}>{t.pNext}</button></div>
      </fieldset>

      {/* 2. Photos */}
      <fieldset ref={(el) => { stepRefs.current[1] = el; }} hidden={step !== 1} className="panel formgrid" style={{ border: 0 }}>
        <div className="field">
          <span>{t.pPhotos}</span>
          <p className="hint">{t.pPhotosHint}</p>
        </div>
        <div className="photos">
          {photos.map((p, i) => (
            <div className="ph" key={p.url}>
              <img src={p.url} alt="" />
              {i === 0 && <span className="cover">{t.pCover}</span>}
              <button type="button" aria-label="Remove photo" onClick={() => { URL.revokeObjectURL(p.url); setPhotos((all) => all.filter((x) => x !== p)); }}>×</button>
            </div>
          ))}
          {photos.length < MAX_PHOTOS && (
            <label className="addphoto">
              <input type="file" accept="image/*" multiple className="sr" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
              <span style={{ fontSize: 28, lineHeight: 1 }}>+</span>
              {busy ? "…" : `${photos.length}/${MAX_PHOTOS}`}
            </label>
          )}
        </div>
        <div className="navbtns">
          <button className="btn ghost" type="button" onClick={() => go(0)}>{t.pBack}</button>
          <button className="btn" type="button" disabled={busy} onClick={() => go(2)}>{t.pNext}</button>
        </div>
      </fieldset>

      {/* 3. Contact */}
      <fieldset ref={(el) => { stepRefs.current[2] = el; }} hidden={step !== 2} className="panel formgrid" style={{ border: 0 }}>
        <div className="formgrid two">
          <div className="field">
            <label htmlFor="name">{t.pName}</label>
            <input id="name" name="name" className="input" required minLength={2} maxLength={60} autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="phone">{t.pPhone}</label>
            <input id="phone" name="phone" className="input" required inputMode="tel" autoComplete="tel" pattern="(\+?92|0)3[0-9]{2}[\- ]?[0-9]{7}" placeholder="03001234567" title={t.pBadPhone} />
            <span className="hint">{t.pPhoneHint}</span>
          </div>
          <div className="field">
            <label htmlFor="city">{t.city}</label>
            <select id="city" name="city" className="input" required defaultValue="">
              <option value="" disabled>—</option>
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="area">{t.pArea}</label>
            <input id="area" name="area" className="input" maxLength={60} placeholder="DHA, Johar Town…" />
          </div>
        </div>
        <div className="field">
          <span>{t.pSellerType}</span>
          <div className="seg">
            <label><input type="radio" name="sellerType" value="individual" defaultChecked /><span>{t.individual}</span></label>
            <label><input type="radio" name="sellerType" value="dealer" /><span>{t.dealer}</span></label>
          </div>
        </div>
        <div className="navbtns">
          <button className="btn ghost" type="button" onClick={() => go(1)}>{t.pBack}</button>
          <button className="btn" type="button" onClick={() => go(3)}>{t.pNext}</button>
        </div>
      </fieldset>

      {/* 4. Free or Featured */}
      <fieldset ref={(el) => { stepRefs.current[3] = el; }} hidden={step !== 3} className="formgrid" style={{ border: 0, padding: 0, margin: 0 }}>
        <h2 style={{ fontSize: "1.3rem" }}>{t.pChoose}</h2>
        <div className="plans">
          <button type="button" className="plan" aria-pressed={plan === "free"} onClick={() => setPlan("free")}>
            <h3>{t.pFreeTitle}</h3>
            <div className="amt">{t.free}</div>
            <ul><li>{t.pFreeA}</li><li>{t.pFreeB}</li></ul>
          </button>
          <button type="button" className="plan gold" aria-pressed={plan === "featured"} onClick={() => setPlan("featured")}>
            <span className="ribbon">{t.pFeatRibbon}</span>
            <h3>{t.pFeatTitle}</h3>
            <div className="amt">{price(cat.featured[days])}</div>
            <ul><li>{t.pFeatA}</li><li>{t.pFeatB}</li><li>{t.pFeatC}</li></ul>
          </button>
        </div>
        {plan === "featured" && (
          <div className="days" role="group" aria-label={t.pDays}>
            {[7, 15, 30].map((d) => (
              <button key={d} type="button" aria-pressed={days === d} onClick={() => setDays(d)}>
                <b>{d} {t.pDays}</b>
                <small>{price(cat.featured[d])}</small>
              </button>
            ))}
          </div>
        )}
        <p className="hint">{t.pTerms}</p>
        <div className="navbtns">
          <button className="btn ghost" type="button" onClick={() => go(2)}>{t.pBack}</button>
          <button className="btn lg" type="submit" disabled={pending}>{pending ? t.pPublishing : t.pPublish}</button>
        </div>
      </fieldset>
    </form>
  );
}

/** Suggests a fair asking price from the fields the seller already filled in. */
function FairPrice({ t }: { t: Dict }) {
  const [newPrice, setNewPrice] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const val = (id: string) => (document.getElementById(id) as HTMLInputElement | null)?.value || "";
  const num = (s: string) => Number(s.replace(/[^0-9]/g, "")) || 0;
  const suggest = () => {
    const battery = (val("batteryType") || "lithium") as Battery;
    const v = estimate({
      kind: "bike",
      newPrice: num(newPrice) || TYPICAL_NEW_PRICE[battery],
      year: num(val("year")) || new Date().getFullYear() - 1,
      battery,
      batteryHealth: num(val("batteryHealth")) || undefined,
      condition: "good",
      km: num(val("mileageKm")) || undefined,
    });
    setResult(v ? v.fair : null);
  };
  const use = () => {
    const el = document.getElementById("price") as HTMLInputElement | null;
    if (el && result) { el.value = String(result); el.focus(); }
  };
  return (
    <div className="fairbox">
      <b>{t.fpTitle}</b>
      <div className="row">
        <div className="field">
          <label htmlFor="fp-new">{t.fpNew}</label>
          <input id="fp-new" className="input" inputMode="numeric" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} placeholder="285000" />
        </div>
        <button type="button" className="btn dark" onClick={suggest}>{t.fpBtn}</button>
      </div>
      {result !== null && (
        <div className="row" style={{ alignItems: "center" }}>
          <span>{t.fpResult}: <b>Rs {result.toLocaleString("en-PK")}</b></span>
          <button type="button" className="btn sm" onClick={use}>{t.fpUse}</button>
        </div>
      )}
      <small className="hint">{t.fpNote} <a href="/price-calculator" target="_blank">{t.priceCalc}</a></small>
    </div>
  );
}
