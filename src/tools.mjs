// Free EV calculators: /tools/ and /tools/<slug>/. The maths lives in public/assets/tools.js.
// Text is [English, Urdu]. Defaults are examples a visitor can change; update the petrol and unit rates now and then.

const num = (id, label, value, unit, extra = {}) => ({ id, label, value, unit, ...extra });

export const rates = { petrol: 305, unit: 55, asOf: "28 December 2026" };

export const tools = [
  {
    slug: "ebike-charging-savings-calculator", kind: "savings", icon: "zap", cat: "charging",
    name: ["eBike Charging Savings Calculator", "ای بائیک چارجنگ بچت کیلکولیٹر"],
    title: "eBike Charging Cost Calculator Pakistan - Petrol vs Electric Bike",
    short: ["Compare a month of petrol with a month of charging, in rupees.", "ایک مہینے کے پیٹرول اور چارجنگ کا خرچ روپے میں دیکھیں۔"],
    fields: [
      num("km", ["Distance per day", "روزانہ فاصلہ"], 40, "km"),
      num("days", ["Riding days per month", "مہینے میں کتنے دن"], 26, "days", { max: 31 }),
      num("kmpl", ["Petrol bike average", "پیٹرول بائیک کی ایوریج"], 45, "km/litre"),
      num("petrol", ["Petrol price", "پیٹرول کی قیمت"], rates.petrol, "Rs/litre"),
      num("full", ["Units for one full charge", "ایک فل چارج کے یونٹ"], 2.5, "units", { step: 0.1 }),
      num("range", ["Range on one charge", "ایک چارج پر رینج"], 80, "km"),
      num("rate", ["Electricity rate", "بجلی کا ریٹ"], rates.unit, "Rs/unit"),
    ],
    main: ["You save every month", "ہر مہینے بچت"],
    out: [["petrolCost", ["Petrol per month", "ماہانہ پیٹرول"]], ["chargeCost", ["Charging per month", "ماہانہ چارجنگ"]], ["oneCharge", ["One full charge", "ایک فل چارج"]], ["year", ["Saving per year", "سالانہ بچت"]]],
    how: ["Petrol cost = monthly distance ÷ bike average × petrol price.", "Charging cost = monthly distance ÷ range × units for a full charge × your unit rate."],
    note: `Petrol is set to Rs ${rates.petrol} per litre (${rates.asOf}). Rs ${rates.unit} per unit is an example with taxes included. Use the rate from your own bill.`,
    faqs: [
      ["How many units does an electric bike use for a full charge?", "It depends on the battery. Multiply voltage by amp-hours and divide by 1,000. A 72V 32Ah battery is about 2.3 units, and the charger uses a little extra."],
      ["Which electricity rate should I enter?", "Divide your last bill's total by the units you used. That gives your real rate with taxes and adjustments."],
      ["Does this include maintenance or battery replacement?", "No. It compares petrol with electricity only. Service, tyres and battery replacement are separate."],
    ],
    related: ["ebike-showroom-software-pakistan", "ev-manufacturing-software-pakistan", "battery-swap-station-software"],
  },
  {
    slug: "ebike-installment-emi-calculator", kind: "emi", icon: "wallet", cat: "ebike",
    name: ["eBike Installment (EMI) Calculator", "ای بائیک قسط کیلکولیٹر"],
    title: "eBike Installment Calculator Pakistan - EMI and Qist Plan",
    short: ["Monthly qist for 6, 12 and 24 months, with down payment and markup.", "ڈاؤن پیمنٹ اور مارک اپ کے ساتھ 6، 12 اور 24 ماہ کی قسط۔"],
    fields: [
      num("price", ["Bike price", "بائیک کی قیمت"], 250000, "Rs", { step: 1000 }),
      num("down", ["Down payment", "ڈاؤن پیمنٹ"], 75000, "Rs", { step: 1000, zero: true }),
      num("markup", ["Markup per year", "سالانہ مارک اپ"], 20, "%", { step: 0.5, zero: true }),
      num("months", ["Your plan", "آپ کا پلان"], 12, "months", { max: 60, step: 1 }),
    ],
    select: { id: "method", label: ["Markup type", "مارک اپ کی قسم"], options: [["flat", ["Flat (common in showrooms)", "فلیٹ (شورومز میں عام)"]], ["reducing", ["Reducing balance (bank style)", "کم ہوتا بیلنس (بینک کی طرح)"]]] },
    main: ["Monthly installment", "ماہانہ قسط"],
    out: [["financed", ["Amount on installments", "قسطوں کی رقم"]], ["markupRs", ["Total markup", "کل مارک اپ"]], ["total", ["Total customer pays", "گاہک کی کل ادائیگی"]]],
    table: [["Plan", "پلان"], ["Per month", "ماہانہ"], ["Total markup", "کل مارک اپ"], ["Total paid", "کل ادائیگی"]],
    how: ["Flat: markup is charged on the full financed amount for the whole period, then divided by the months.", "Reducing: markup is charged only on the balance still owed, so the total is lower at the same rate."],
    note: "The price, down payment and markup are examples. Enter your showroom's own numbers. Processing fees and insurance are not included.",
    faqs: [
      ["What is the difference between flat and reducing markup?", "Flat markup stays on the full amount until the last month. Reducing markup falls as the customer pays, so 20% flat costs clearly more than 20% reducing."],
      ["Can I share the plan with a customer?", "Yes. Press Share on WhatsApp and the plan opens as a ready message."],
      ["How do I track installments after the sale?", "This tool gives the quote. Our EV Bike Installment Software keeps the customer record, guarantor, due dates, reminders and ledger."],
    ],
    related: ["ev-bike-installment-software", "ebike-showroom-software-pakistan", "ev-dealership-management-software"],
  },
  {
    slug: "solar-ev-load-calculator", kind: "solar", icon: "sun", cat: "solar",
    name: ["Solar + EV Load Calculator", "سولر اور ای وی لوڈ کیلکولیٹر"],
    title: "Solar EV Charging Calculator Pakistan - Load and Daily Range",
    short: ["See how many kilometres your spare solar units can give your EV.", "دیکھیں فالتو سولر یونٹ سے ای وی کتنے کلومیٹر چلے گی۔"],
    fields: [
      num("kw", ["Solar system size", "سولر سسٹم کا سائز"], 5, "kW", { step: 0.5 }),
      num("sun", ["Good sun hours per day", "روزانہ دھوپ کے گھنٹے"], 4.5, "hours", { step: 0.1, max: 12 }),
      num("home", ["Home use per day", "گھر کا روزانہ استعمال"], 12, "units", { step: 0.5, zero: true }),
      num("commute", ["Your travel per day", "آپ کا روزانہ سفر"], 40, "km", { zero: true }),
    ],
    select: { id: "per100", label: ["Your vehicle", "آپ کی گاڑی"], options: [["3.2", ["eBike or scooter (3.2 units per 100 km)", "ای بائیک یا اسکوٹر (3.2 یونٹ فی 100 کلومیٹر)"]], ["8", ["E-rickshaw or loader (8 units per 100 km)", "ای رکشہ یا لوڈر (8 یونٹ فی 100 کلومیٹر)"]], ["16", ["Electric car (16 units per 100 km)", "الیکٹرک کار (16 یونٹ فی 100 کلومیٹر)"]]] },
    main: ["EV range from spare solar, per day", "فالتو سولر سے روزانہ رینج"],
    out: [["made", ["Solar units made per day", "روزانہ سولر یونٹ"]], ["spare", ["Spare units per day", "روزانہ فالتو یونٹ"]], ["need", ["Units your travel needs", "آپ کے سفر کے یونٹ"]], ["extra", ["Extra solar needed", "مزید سولر درکار"]]],
    how: ["Solar units = system size × sun hours × 0.8 (heat, dust and inverter losses).", "Range = spare units ÷ what your vehicle uses per km."],
    note: "Sun hours change with city and season, and vehicle use is a typical figure. The result assumes the EV charges while solar is producing, or that you store the units. Ask your installer for a site survey before buying.",
    faqs: [
      ["Can I charge an electric bike directly from home solar?", "Yes. An eBike charger is a small load, usually a few hundred watts, so it runs from the same inverter as other home appliances. Charge in the daytime to use solar units directly."],
      ["What if I charge at night?", "Then the units come from your battery or from the grid. With net metering or net billing, the saving depends on your own export and import rates."],
      ["How much extra solar does an electric car need?", "Enter your daily travel and choose Electric car. The calculator shows the extra kW needed if your spare units are not enough."],
    ],
    related: ["solar-panel-manufacturing-software", "solar-crm-software-pakistan", "ev-charging-station-software"],
  },
];

// Free tools mentioned on software pages: slug -> [tool kind, sentence]. {tool} becomes the link.
export const toolLinks = {
  "ev-manufacturing-software-pakistan": [["savings", "Pricing a new model? Show dealers what the rider saves on petrol with the free {tool}."]],
  "ebike-showroom-software-pakistan": [["savings", "Show a customer the petrol saving before they ask for a discount, with the free {tool}."], ["emi", "If they want to pay in qist, the free {tool} gives the 6, 12 and 24 month plan on the spot."]],
  "ev-bike-installment-software": [["emi", "Need a quick quote first? The free {tool} works out the monthly qist, and this software tracks it after the sale."]],
  "ebike-rental-software-pakistan": [["savings", "Riders ask what a day on the road costs. The free {tool} gives charging cost against petrol."]],
  "ev-dealership-management-software": [["emi", "Share the free {tool} with your dealers, so every branch quotes installments the same way."], ["savings", "The free {tool} gives their sales staff a rupee figure to show customers."]],
  "pave-scheme-software": [["emi", "To see what remains after the subsidy in monthly terms, use the free {tool}."]],
  "ev-car-showroom-software": [["solar", "Buyers with solar at home often ask about charging. The free {tool} shows how many kilometres their spare units give."]],
  "ev-car-leasing-finance-software": [["emi", "For a quick estimate of a flat or reducing markup plan, try the free {tool}."]],
  "solar-panel-manufacturing-software": [["solar", "Your installers can size a system for homes with an EV using the free {tool}."]],
  "solar-crm-software-pakistan": [["solar", "Ask every lead if they plan to buy an EV, then size the system with the free {tool}."]],
  "solar-erp-software-pakistan": [["solar", "Before the survey, estimate a home's EV charging load with the free {tool}."]],
  "solar-pos-software": [["solar", "Walk-in customer with an e-bike? The free {tool} shows the extra solar they need."]],
  "solar-installment-software": [["solar", "To choose the right system size before the qist plan, use the free {tool}."]],
  "solar-amc-software": [["solar", "If a client adds an EV, check the new load with the free {tool} on your next visit."]],
  "ev-workshop-software": [["savings", "Customers comparing petrol and electric can check the monthly cost on the free {tool}."]],
  "e-rickshaw-rental-software": [["solar", "Charging rickshaws from your own solar? The free {tool} shows the range your spare units give."]],
  "ev-charging-station-software": [["savings", "Give drivers a simple cost comparison with the free {tool}."], ["solar", "Planning solar for the station? Start with the free {tool}."]],
  "battery-swap-station-software": [["savings", "To explain swap pricing against petrol, use the free {tool}."]],
  "ev-delivery-fleet-software": [["savings", "Moving riders from petrol to electric? Estimate the monthly saving per bike with the free {tool}."]],
  "ev-taxi-software": [["solar", "Drivers who charge at home can check their solar range with the free {tool}."]],
  "ev-charging-finder-app": [["savings", "Compare charging with petrol on the free {tool}."]],
};

export const toolStrings = {
  "tools.nav": ["Free EV Tools", "مفت ای وی ٹولز"],
  "tools.eyebrow": ["Free EV Tools", "مفت ای وی ٹولز"],
  "tools.h": ["Do the maths before you buy or sell", "خریدنے یا بیچنے سے پہلے حساب کریں"],
  "tools.p": ["Free calculators for customers and showrooms. No sign-up.", "گاہک اور شوروم دونوں کے لیے مفت کیلکولیٹر۔ سائن اپ کی ضرورت نہیں۔"],
  "tools.open": ["Open calculator", "کیلکولیٹر کھولیں"],
  "tools.all": ["All free tools", "تمام مفت ٹولز"],
  "tools.input": ["Your numbers", "آپ کے اعداد"],
  "tools.share": ["Share on WhatsApp", "واٹس ایپ پر شیئر کریں"],
  "tools.how": ["How it is calculated", "حساب کیسے ہوتا ہے"],
  "tools.guides": ["Read more", "مزید پڑھیں"],
  "tools.soft": ["Software for this business", "اس کاروبار کے لیے سافٹ ویئر"],
};
for (const t of tools) {
  const k = `tool.${t.kind}`;
  toolStrings[`${k}.name`] = t.name; toolStrings[`${k}.short`] = t.short; toolStrings[`${k}.main`] = t.main;
  t.fields.forEach((f) => (toolStrings[`${k}.f.${f.id}`] = f.label));
  t.out.forEach(([id, l]) => (toolStrings[`${k}.o.${id}`] = l));
  if (t.select) { toolStrings[`${k}.f.${t.select.id}`] = t.select.label; t.select.options.forEach(([v, l]) => (toolStrings[`${k}.v.${v}`] = l)); }
  if (t.table) t.table.forEach((l, i) => (toolStrings[`${k}.t.${i}`] = l));
}
