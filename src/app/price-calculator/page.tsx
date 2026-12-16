import type { Metadata } from "next";
import { getDict } from "@/lib/i18n";
import { Shell } from "@/components/Shell";
import { PriceCalc } from "@/components/PriceCalc";
import type { Battery, Kind } from "@/lib/valuation";

export const metadata: Metadata = {
  title: "Used Electric Bike, Scooty & EV Car Price Calculator Pakistan",
  description: "What is my used e-bike, scooty or EV car worth? Free calculator for Pakistan: enter the new price, year, battery type and battery health to get a fair used price in rupees.",
  alternates: { canonical: "/price-calculator" },
};

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : "");

export default async function PriceCalculatorPage({ searchParams }: { searchParams: SP }) {
  const { t, lang } = await getDict();
  const sp = await searchParams;
  const battery = one(sp.battery);
  const init = {
    kind: (one(sp.kind) === "car" ? "car" : "bike") as Kind,
    year: Number(one(sp.year)) || undefined,
    battery: (["lithium", "lead-acid", "graphene"].includes(battery) ? battery : undefined) as Battery | undefined,
    asking: Number(one(sp.price)) || undefined,
    health: Number(one(sp.health)) || undefined,
  };
  return (
    <Shell t={t} lang={lang}>
      <div className="wrap" style={{ paddingBlock: 28 }}>
        <div className="stack" style={{ gap: 6, marginBottom: 18 }}>
          <span className="kicker">{lang === "ur" ? "Muft tool" : "Free tool"}</span>
          <h1>{lang === "ur" ? "Purani EV ki qeemat ka calculator" : "Used EV price calculator"}</h1>
          <p className="hint" style={{ fontSize: "1rem" }}>
            {lang === "ur"
              ? "Apni ya kisi ad ki e-bike, scooty ya EV car ki munasib qeemat 10 second mein maloom karein."
              : "Find a fair price for a used e-bike, scooty or EV car in 10 seconds, whether you're buying or selling."}
          </p>
        </div>
        <PriceCalc lang={lang} init={init} />
        <p className="hint" style={{ marginTop: 18 }}>
          {lang === "ur" ? "Nayi EV car ki on-road qeemat aur qist? " : "Buying a new EV car? "}
          <a href="/ev-car-price-calculator/">{lang === "ur" ? "EV Car Price Calculator" : "See on-road price and monthly installment"}</a>
        </p>
      </div>
    </Shell>
  );
}
