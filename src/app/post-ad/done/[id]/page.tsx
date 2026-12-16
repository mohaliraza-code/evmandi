import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategory, PAYMENT, SITE, waLink } from "@/lib/config";
import { getStore } from "@/lib/data";
import { getDict } from "@/lib/i18n";
import { Shell } from "@/components/Shell";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { PaymentForm } from "./PaymentForm";

export const metadata: Metadata = { title: "Ad submitted", robots: { index: false } };

export default async function Done({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const l = await getStore().byId(id);
  if (!l) notFound();
  const { t, lang } = await getDict();
  const amount = l.featuredDays ? getCategory(l.category)!.featured[l.featuredDays] : 0;
  const amountText = `Rs ${amount.toLocaleString("en-PK")}`;

  return (
    <Shell t={t} lang={lang}>
      <div className="wrap">
        <div className="post">
          <div className="panel done">
            <div className="tick"><Icon name="check" size={36} /></div>
            <h1 style={{ fontSize: "clamp(1.6rem,4vw,2.2rem)" }}>{t.pDoneTitle}</h1>
            <p className="hint" style={{ fontSize: "1rem", maxWidth: 520 }}>{t.pDoneSub}</p>
            <p><b>{l.title}</b></p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
              {l.status === "active" && <a className="btn ghost" href={`/ad/${l.slug}`}>{t.pViewAd}</a>}
              <a className="btn ghost" href="/post-ad">{t.pAnother}</a>
            </div>
          </div>

          {l.featuredDays && l.paymentStatus !== "verified" && (
            <div className="panel pay">
              <h2 style={{ fontSize: "1.3rem", display: "flex", gap: 8, alignItems: "center" }}><Icon name="star" /> {t.pPayTitle}</h2>
              <p className="hint" style={{ fontSize: ".95rem" }}>{t.pPaySub}</p>
              <div className="acct"><span>{t.pPayAmount} ({l.featuredDays} {t.pDays})</span><b>{amountText}</b></div>
              {PAYMENT.jazzcash && <div className="acct"><span>JazzCash{PAYMENT.title && ` · ${PAYMENT.title}`}</span><b>{PAYMENT.jazzcash}</b></div>}
              {PAYMENT.easypaisa && <div className="acct"><span>Easypaisa{PAYMENT.title && ` · ${PAYMENT.title}`}</span><b>{PAYMENT.easypaisa}</b></div>}
              {!PAYMENT.jazzcash && !PAYMENT.easypaisa && (
                <a className="btn wa" href={waLink(`Featured payment for my ad "${l.title}" (${amountText}). Ad ID: ${l.id.slice(0, 8)}`, SITE.whatsapp)} target="_blank" rel="noopener">
                  <WhatsAppIcon /> {t.pPayWa}
                </a>
              )}
              {l.paymentStatus === "submitted" ? <p className="notice ok">{t.pPayThanks}</p> : <PaymentForm id={l.id} t={t} />}
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
