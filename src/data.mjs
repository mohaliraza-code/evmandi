// Single source of truth for the EV Mandi catalogue.
// Edit this file, then run `node build.mjs` to regenerate every page in /public.

export const site = {
  name: "EVMandi",
  // Live domain (Hostinger). Used for canonical URLs + sitemap.
  url: "https://evmandi.com",
  // TODO: replace with the real WhatsApp business number (country code, no +, no spaces).
  whatsapp: "923288044440",
  email: "hello@evmandi.com",
};

// First clients, shown under the hero. Add a logo file later by setting logo: "assets/clients/x.png".
export const clients = [
  { name: "Millat Xado", note: "DMS" },
  { name: "Margalla Heavy Industry", note: "" },
  { name: "Okla Pakistan", note: "" },
  { name: "E Crown Mobility", note: "" },
];

// EV news: all items run in the news ticker; the 3 newest also show as cards. Keep every item linked to its original report.
export const news = [
  {
    date: "2026-05-06", tag: "PAVE Scheme",
    title: "Rs 9 billion approved for PAVE Phase 2: 116,000 e-bikes and 3,170 rickshaws",
    text: "The federal government approved a Rs 9 billion package for Phase 2 of the PAVE scheme, targeting 119,170 electric vehicles this fiscal year.",
    source: "TechJuice", url: "https://www.techjuice.pk/govt-approves-rs-9-billion-subsidy-for-e-bikes-under-pave-phase-2/",
  },
  {
    date: "2026-01-22", tag: "Policy",
    title: "Rs 100 billion EV subsidy planned till 2030 under PAVE",
    text: "The PAVE scheme provides Rs 100.36 billion over five years for electric bikes, rickshaws, loaders, cars, buses and trucks.",
    source: "ProPakistani", url: "https://propakistani.pk/2026/01/22/govt-to-give-rs-100-billion-subsidy-on-electric-vehicles-till-2030/",
  },
  {
    date: "2026-12-12", tag: "Industry",
    title: "125 companies now licensed to make EVs in Pakistan",
    text: "113 licences are for electric two-wheelers, 10 for three-wheelers and 2 for four-wheelers, the Ministry of Industries told the National Assembly.",
    source: "Minute Mirror", url: "https://minutemirror.com.pk/electric-vehicle-licences-go-125-673075/",
  },
  {
    date: "2026-02-13", tag: "PAVE Scheme",
    title: "PAVE scheme subsidy of up to Rs 80,000 on electric bikes",
    text: "The government has started disbursing subsidies for e-bikes and e-rickshaws under the Pakistan Accelerated Vehicle Electrification scheme.",
    source: "Profit", url: "https://profit.pakistantoday.com.pk/2026/02/13/govt-begins-rs80000-subsidy-disbursement-for-e-bikes-rickshaws",
  },
  {
    date: "2025-04-16", tag: "Charging",
    title: "EV charging tariff cut to about Rs 39.70 per unit",
    text: "NEPRA cut the base charging-station tariff by 45%, bringing the effective rate down from Rs 71.10 to about Rs 39.70 per unit including taxes.",
    source: "The News", url: "https://thenews.com.pk/print/1301881-nepra-cuts-ev-charging-tariff-by-45pc-backs-cross-subsidy-plan",
  },
];

export const categories = [
  { id: "ebike", name: "eBike", long: "eBike Dealer Management System", icon: "bike", blurb: "Showroom, installments, rental, dealership, PAVE and assembly." },
  { id: "crm", name: "CRM & AI Agent", long: "CRM & AI Agent for EV Business", icon: "bot", blurb: "Lead CRM and an AI agent that replies to customers on WhatsApp." },
  { id: "car", name: "EV Car", long: "EV Car Showroom & Rental System", icon: "car", blurb: "Showroom and rental software for electric cars." },
  { id: "solar", name: "Solar", long: "Solar CRM, ERP & POS", icon: "sun", blurb: "CRM, ERP, POS, installments and AMC for solar companies." },
  { id: "service", name: "Service & Parts", long: "EV Workshop & Parts Management", icon: "wrench", blurb: "Workshops, battery warranty and spare parts." },
  { id: "rickshaw", name: "Rickshaw", long: "E-Rickshaw ERP & Fleet Management", icon: "rickshaw", blurb: "Software for e-rickshaw manufacturers and rickshaw rental fleets." },
  { id: "charging", name: "Charging & Fleet", long: "Charging, Fleet & GPS Apps", icon: "zap", blurb: "Charging, swapping, fleets, taxis, GPS and driver apps." },
  { id: "events", name: "Events", long: "EV Event Booking System", icon: "ticket", blurb: "Expos, test-drive days and EV event bookings." },
];

// Each item: slug is the page URL (keyword-rich), cat links to categories[].id.
// video (optional): file = public/assets/video/<file>.mp4 + .webp poster; points = what the video shows.
export const software = [
  // A - eBike
  {
    slug: "ebike-showroom-software-pakistan", cat: "ebike", icon: "store", tag: "Showroom",
    name: "eBike Showroom Software", seoTitle: "eBike Showroom Software in Pakistan",
    short: "Stock, chassis & battery numbers, sales invoices and customer records for e-bike showrooms.",
    problem: "Most e-bike showrooms still track chassis numbers, battery serials and sales on registers or WhatsApp. Stock goes missing, warranty claims get disputed and the owner never sees the true daily profit.",
    features: ["Model-wise stock with chassis, motor & battery serials", "Fast sales invoice with PKR pricing and discounts", "Customer profiles with CNIC and purchase history", "Daily cash book, expenses and profit report", "Warranty start date auto-linked to every sale", "Multi-branch stock transfer and branch reports"],
    video: { file: "ebike-showroom-software-demo", w: 720, h: 1280, sec: 37, date: "2026-12-22", points: ["Customer booking", "Chassis number search", "Installment plan with monthly amount", "Receivables ledger", "Balanced double-entry accounts"] },
    audience: ["eBike showrooms", "Multi-brand outlets", "Brand flagship stores"],
  },
  {
    slug: "ev-bike-installment-software", cat: "ebike", icon: "wallet", tag: "Installments",
    name: "EV Bike Installment Software", seoTitle: "EV Bike on Installments Software - Qist Software",
    short: "Installment plans, guarantor records, due-date reminders and recovery tracking for e-bikes.",
    problem: "Installment sales grow fast but recovery is where money is lost. Missed due dates, untracked guarantors and manual ledgers make it hard to know who owes what.",
    features: ["Customer and guarantor record", "6, 12 and 24 month plans", "Markup calculated for you", "Qist schedule", "Payments and receipts", "Receipt PDF on WhatsApp", "Installments due list", "AI Workflow reminders", "Recovery history", "Promise to pay", "Double Entry accounts", "Staff roles"],
    modules: [
      "Phone, CNIC and guarantor details are saved together before the bike leaves the showroom.",
      "Choose the bike, advance and months. The plan is ready while the customer waits.",
      "Registration fee, markup and monthly qist are added up by the system. No calculator needed.",
      "Every due date and amount for the full plan, with paid, due and late status.",
      "Enter the payment, print the receipt, and the balance updates by itself.",
      "Send the receipt to the customer as a PDF with a ready message.",
      "Who pays today, who is late and what is coming in the next days, on one screen.",
      "Every morning: today's qist, late customers and promises. Reminder messages are ready to send.",
      "Every call, visit and note of a late customer, with the date and the officer's name.",
      "Save the date a customer promised to pay and get reminded about it.",
      "Every sale, advance and qist posts by itself. Debit always equals credit.",
      "Recovery officers see customers and due lists. Only the owner sees accounts.",
    ],
    faqs: [
      ["Can I set my own markup and months?", "Yes. Plan length and markup are set for your showroom, and the advance can be different on every sale."],
      ["Can I sell on cash in the same system?", "Yes. Choose cash or installments on each sale. Both go to the same stock and accounts."],
      ["Can I try the installment software myself?", "Yes. Open the live demo on this page. It has sample customers, so you can click everything without signing up."],
    ],
    demo: "ebike-installment",
    video: { file: "ev-bike-installment-software-demo", w: 720, h: 1280, sec: 86, date: "2026-12-23", points: ["Customer and guarantor record", "Plan with markup and monthly qist", "Full qist schedule", "Payment receipt, print or WhatsApp PDF", "AI Workflow reminder for due and late customers", "Recovery history and Double Entry accounts"] },
    audience: ["Installment dealers", "eBike showrooms", "Micro-finance partners"],
  },
  {
    slug: "ebike-rental-software-pakistan", cat: "ebike", icon: "key", tag: "Rental",
    name: "eBike Rental Management System", seoTitle: "eBike Rental Software - Bike Rent / Lease + Fleet",
    short: "Daily, weekly and monthly e-bike rent or lease with rider deposits and fleet status.",
    problem: "Renting e-bikes to riders means tracking who has which bike, when rent is due, battery condition and deposits. Spreadsheets break as soon as the fleet crosses 20 bikes.",
    features: ["Daily, weekly and monthly rent or lease-to-own plans", "Rider KYC, security deposit and agreement record", "Live fleet board: available, rented, in workshop", "Rent due alerts and payment collection log", "Damage, fine and battery swap history per bike", "Fleet utilisation and earning per bike report"],
    video: { file: "ebike-rental-battery-swap-demo", w: 1280, h: 720, sec: 82, date: "2026-12-22", points: ["Control room with live fleet map", "Bike tracking and battery swap", "Rentals and subscriptions", "Stations, maintenance and parts", "Daily accounts, HR shifts and alerts"] },
    audience: ["eBike rental shops", "Delivery rider fleets", "Lease-to-own operators"],
  },
  {
    slug: "ev-dealership-management-software", cat: "ebike", icon: "users", tag: "Dealers",
    name: "EV Dealer Management System (DMS)", seoTitle: "EV Dealership Management Software in Pakistan",
    short: "Dealer network, stock allocation, targets and dealer ledgers for EV brands and distributors.",
    problem: "EV brands selling through dealers across cities lose visibility the moment stock leaves the warehouse. Targets, credit limits and dealer payments end up scattered in calls and chats.",
    features: ["Dealer records", "Credit limits", "Online dealer orders", "One-click approval", "Dispatch and gate pass", "Chassis, motor and battery tracking", "Dealer-wise stock", "AI Workflow reminders", "WhatsApp messages", "Targets and incentives", "Dealer ledger with Double Entry", "Dealer portal"],
    modules: [
      "City, territory, owner, phone and credit limit of every dealer in one record.",
      "See how much credit each dealer has used. An order over the limit cannot be approved.",
      "Dealers choose models and quantity on their phone and send the order to you.",
      "Approve the order and it moves to dispatch. Nothing is lost in calls and chats.",
      "A digital gate pass lists every bike that leaves, so nothing goes out without a record.",
      "Search any chassis, motor or battery number and see which dealer has that bike.",
      "How many bikes each dealer has in stock and how many were sold this month.",
      "Shows late payments, dealers low on stock and new orders that wait for approval.",
      "Payment and stock reminders are written for you with the dealer's name, amount and days late.",
      "Set a monthly target for every dealer. The incentive is calculated when the target is done.",
      "Every dispatch and payment posts by itself. See the balance of each dealer at any time.",
      "Each dealer sees only their own stock, target, balance and orders.",
    ],
    faqs: [
      ["Can dealers log in themselves?", "Yes. A dealer gets their own view to place orders and see their stock, target and balance. They do not see other dealers."],
      ["Can I stop orders over the credit limit?", "Yes. Every dealer has a credit limit, and an order that goes over it cannot be approved."],
      ["Can I try the dealer management software myself?", "Yes. Open the live demo on this page. It has sample dealers and bikes, so you can click everything without signing up."],
    ],
    demo: "ebike-dms",
    video: { file: "ev-dealership-management-software-demo", w: 720, h: 1280, sec: 95, date: "2026-12-23", points: ["Dealer record with territory and credit limit", "Online dealer orders with one-click approval", "Chassis, motor and battery of every bike", "Reminders for late payments and low stock", "Monthly targets and incentives", "Dealer ledger with Double Entry"] },
    audience: ["EV brands", "Distributors", "Regional dealers"],
  },
  {
    slug: "pave-scheme-software", cat: "ebike", icon: "landmark", tag: "Govt Scheme",
    name: "PAVE Scheme Software", seoTitle: "PAVE Scheme Software - Govt E-Bike Scheme Management",
    short: "Manage PAVE and CM Punjab e-bike cases from application to delivery and subsidy claim.",
    problem: "Government e-bike schemes bring a wave of applications, pay orders and delivery schedules. Handling them by hand slows down deliveries and leaves your subsidy money stuck.",
    features: ["Case tracker", "PAVE and CM Punjab", "New application form", "Cash or bank lease", "Pay order tracking", "Pending with", "Bike allocation", "Dispatch and delivery", "AI Workflow reminders", "Subsidy claims", "Double Entry posting", "PITB integration setup"],
    modules: [
      "Every applicant on one screen, with open, stuck, ready and delivered cases counted for you.",
      "Run both schemes together. Set the subsidy amount of each scheme in settings.",
      "Save the ticket number, CNIC, phone, city and bike model as on the scheme portal.",
      "Choose cash purchase or bank lease, and who claims the subsidy: the customer or the company.",
      "The expected pay order is calculated. See which ones are received and which are cleared.",
      "See if a case is waiting for the customer, bank, company or government, and for how many days.",
      "When the pay order is cleared, give a bike and save its chassis, motor and battery number.",
      "Move each case step by step until the bike is handed over. Every step keeps its date.",
      "Shows stuck cases, bikes ready to allocate and claims not sent, with a WhatsApp message ready.",
      "Track every subsidy: to be claimed, submitted or received, with the total amount.",
      "Pay orders, deliveries and subsidy post to accounts by themselves.",
      "Practise in sandbox mode first. The live connection needs an API key from PITB.",
    ],
    faqs: [
      ["Is this a government website?", "No. This is private software for eBike companies and dealers to manage their own scheme cases. Customers apply on the official scheme portal."],
      ["Does it work for both PAVE and CM Punjab?", "Yes. Both schemes are in the software, and you can change the subsidy amount of each one in settings."],
      ["Is it connected to the PITB portal?", "The software has a PITB integration screen with a practice mode. To go live, your company needs an API key from PITB, and then we set up the connection."],
      ["Can I try the scheme software myself?", "Yes. Open the live demo on this page. It has sample cases, so you can click everything without signing up."],
    ],
    demo: "pave-scheme",
    video: { file: "pave-scheme-software-demo", w: 720, h: 1280, sec: 87, date: "2026-12-23", points: ["Every scheme case on one screen", "New application with pay order amount", "Seven steps from application to delivery", "AI Workflow reminders for stuck cases", "Subsidy claims with Double Entry", "PITB integration with practice mode"] },
    audience: ["Participating manufacturers", "Authorised dealers", "Scheme partners"],
  },
  {
    slug: "ev-manufacturing-software-pakistan", cat: "ebike", icon: "factory", tag: "Manufacturing",
    name: "EV Manufacturing ERP", seoTitle: "EV Manufacturing Software - CKD / Assembly",
    short: "CKD kits, bill of materials, assembly line output and serial-level quality checks.",
    problem: "Local EV assembly runs on imported CKD kits with hundreds of parts. Without a BOM and serial tracking, shortages stop the line and quality issues can't be traced back.",
    features: ["Bill of materials per model and variant", "CKD / SKD kit receiving and part shortages", "Assembly work orders and daily output", "Chassis, motor and battery serial mapping", "QC checklist and rejection reasons", "Production cost per unit report"],
    video: { file: "ev-manufacturing-erp-demo", w: 720, h: 1280, sec: 143, date: "2026-12-22", points: ["Bill of materials and work orders", "Material shortage with AI workflow reminder", "Production units and camera QR scan", "QC / PDI checklist with 17 check points", "Battery and motor serial tracking", "Actual cost per bike"] },
    audience: ["EV assemblers", "CKD importers", "Battery pack makers"],
  },

  // CRM & AI
  {
    slug: "ev-crm-software-pakistan", cat: "crm", icon: "target", tag: "CRM",
    name: "EV Sales CRM", seoTitle: "EV CRM Software in Pakistan",
    short: "Every lead from WhatsApp, Facebook, website and walk-ins in one pipeline, with follow-up reminders for your team.",
    problem: "Buyers ask for a price on WhatsApp, Facebook or at the counter, then nobody calls them back. Without a CRM, the owner cannot see how many leads came in, who is following up and why sales were lost.",
    features: ["Leads from WhatsApp, Facebook, website and walk-ins", "Sales pipeline: new, contacted, test ride, quotation, won", "Follow-up reminders for every salesperson", "Quotation in PKR, ready to share on WhatsApp", "Customer history: calls, notes, purchases and service", "Lead source, conversion and salesperson reports"],
    audience: ["eBike and EV car showrooms", "EV brands and distributors", "Solar and rental companies"],
  },
  {
    slug: "ai-agent-for-business-pakistan", cat: "crm", icon: "bot", tag: "AI Agent",
    name: "AI Agent for EV Business", seoTitle: "AI Agent for Business in Pakistan - WhatsApp AI Agent",
    short: "An AI assistant that answers customers on WhatsApp in Urdu and English, collects lead details and reminds your team.",
    problem: "Customers message at night, on Sundays and during rush hours. When the reply comes the next day, they have already bought from someone else. Your staff also spend hours answering the same price and installment questions.",
    features: ["Replies on WhatsApp and website chat, day and night", "Understands Urdu, Roman Urdu and English", "Answers price, model and installment questions from your own data", "Saves name, phone and requirement as a lead in the CRM", "Reminders for low stock, due installments and follow-ups", "Hands the chat to your staff whenever a person is needed"],
    audience: ["Showrooms and dealers", "Rental and swap operators", "Solar and service companies"],
  },

  // B - Car
  {
    slug: "ev-car-showroom-software", cat: "car", icon: "car", tag: "Showroom",
    name: "EV Car Showroom Software", seoTitle: "EV Car Showroom Software in Pakistan",
    short: "Leads, test drives, bookings, VIN stock and delivery tracking for EV car showrooms.",
    problem: "EV car buyers take weeks to decide. Without a proper lead pipeline, test-drive calendar and booking record, showrooms lose serious buyers to slow follow-up.",
    features: ["Lead pipeline from walk-in, web and social", "Test-drive calendar with vehicle allocation", "Booking, token money and delivery date tracking", "VIN-level stock with colour and variant", "Quotation and invoice in PKR", "Salesperson performance dashboard"],
    audience: ["EV car dealerships", "Brand 3S centres", "Import car showrooms"],
  },
  {
    slug: "ev-car-rental-software", cat: "car", icon: "key", tag: "Rental",
    name: "EV Car Rental System", seoTitle: "EV Car Rental Software in Pakistan",
    short: "Bookings, availability calendar, charge level, contracts and damage records for EV car rentals.",
    problem: "EV car rentals add a new layer: battery charge, range and charging costs. Running bookings and handovers on WhatsApp leads to double bookings and unpaid damages.",
    features: ["Online booking with availability calendar", "Self-drive and with-driver rentals", "Handover checklist with charge % and photos", "Digital rental agreement and deposits", "Damage, fines and charging cost billing", "Vehicle utilisation and revenue report"],
    audience: ["Car rental companies", "Corporate fleets", "Tour operators"],
  },

  {
    slug: "ev-car-leasing-finance-software", cat: "car", icon: "landmark", tag: "Leasing",
    name: "EV Car Leasing & Finance Software", seoTitle: "EV Car Leasing & Finance Software in Pakistan",
    short: "Car leasing and finance plans, credit checks, monthly rentals, insurance and buy-back tracking.",
    problem: "Most EV cars in Pakistan are bought on lease or bank finance. Leasing companies and dealers need one place for applications, monthly rentals, insurance renewals and early settlements.",
    features: ["Lease and finance plan builder with PKR rentals", "Application intake with documents and credit notes", "Monthly rental schedule and payment ledger", "Insurance and registration renewal reminders", "Early settlement and buy-back calculator", "Portfolio, overdue and recovery reports"],
    audience: ["Leasing companies", "EV car dealers", "Corporate car schemes"],
  },

  // C - Solar
  {
    slug: "solar-crm-software-pakistan", cat: "solar", icon: "sun", tag: "CRM",
    name: "Solar CRM Software", seoTitle: "Solar CRM Software in Pakistan",
    short: "From first WhatsApp message to net billing: leads, surveys, quotations, installation and payments in one Solar CRM.",
    problem: "Solar leads come from Facebook, WhatsApp and referrals, and each one needs a survey, a load calculation and a quotation. When follow-ups slip, the customer buys from someone else. After the sale, net billing files and payments get lost in chats.",
    features: ["AI lead scoring", "WhatsApp AI Agent", "Pipeline and follow-ups", "Mobile site survey", "Load calculator", "Branded quotation", "Installation projects", "Net billing tracker", "Payments and Double Entry", "Service and AMC", "Customer app", "Owner reports and roles"],
    modules: [
      "Facebook, WhatsApp, website, Google, referral and walk-in leads in one list. AI shows who to call first and why.",
      "Answers in Urdu, Roman Urdu and English, asks for monthly units and suggests a system size, even at night.",
      "Drag a customer from New to Won. AI Workflow reminds you who needs a follow-up today and writes the message.",
      "Roof size, shade, sanctioned load, meter, photos and GPS location, saved on the surveyor's phone.",
      "Type the units from the bill and get system size, panels, roof plan, price, monthly saving and payback.",
      "On-grid, hybrid and battery options side by side with your logo. The customer signs on the phone.",
      "Every step from advance to handover, with checklist, team and panel and inverter serial numbers.",
      "Each file against the NEPRA 2026 time limit for its step, so you know when the DISCO is late.",
      "Advance, delivery, handover or monthly installments, with receipts. Every payment posts to Double Entry by itself.",
      "Complaints, yearly maintenance visits and renewals, so old customers keep bringing income.",
      "The customer sees progress, payments, documents and warranty from one link.",
      "Sales by source and salesperson, targets and commission. Staff never see cost price or profit.",
    ],
    faqs: [
      ["Does it support net billing under the 2026 rules?", "Yes. It tracks each file step by step against the time limits in the NEPRA Prosumer Regulations 2026, and warns you if the system is larger than the customer's sanctioned load."],
      ["Can it handle both on-grid and hybrid systems?", "Yes. You can quote on-grid, hybrid and battery systems, and the customer can compare them in one proposal."],
      ["Can I try the Solar CRM myself?", "Yes. Open the live demo on this page. It has sample customers, so you can click everything without signing up."],
    ],
    demo: "solar-crm",
    video: { file: "solar-crm-software-demo", w: 720, h: 1280, sec: 132, date: "2026-12-22", points: ["Leads from every source with AI score", "WhatsApp AI Agent and follow-up reminders", "Site survey and load calculator", "Quotation signed on the phone", "Installation and net billing tracker", "Payments posted to Double Entry"] },
    audience: ["Solar installers", "Solar sales teams", "EPC companies", "Solar dealers with installation teams"],
  },
  {
    slug: "solar-erp-software-pakistan", cat: "solar", icon: "layers", tag: "ERP",
    name: "Solar ERP Software", seoTitle: "Solar ERP Software in Pakistan",
    short: "Projects, stock, purchase, accounts and payroll in one Solar ERP, with the real profit of every project.",
    problem: "The project is complete and the payment is in, but few solar owners know their real profit. And when the team is already on site and the inverter is not in stock, work stops, the customer gets angry and the loss is yours.",
    features: ["Project costing", "Real profit per project", "Live inventory", "AI Workflow reminders", "Purchase orders", "Material issue to site", "Serial number tracking", "Double Entry accounts", "Invoices and receivables", "Site expenses", "Attendance and payroll", "Owner reports and roles"],
    modules: [
      "A clear budget for panels, inverter, structure, labour and transport, with planned cost next to actual cost.",
      "See which project made money, which one did not, and which cost went above plan.",
      "Stock in every warehouse: what is available, what is reserved for a project and what is short.",
      "Tells you what to order before the work stops, which invoice is late and which supplier to pay.",
      "The quantity is filled from your projects. Supplier rate, delivery date and payment stay in one record.",
      "Scan the serial number or issue in bulk. Stock goes down and the project cost goes up together.",
      "Find any panel, inverter or battery and see which customer's site it is on, for warranty claims.",
      "Every sale, purchase, expense and salary posts by itself. Ledger and trial balance always match.",
      "Invoices, part payments and overdue customers, with the total you still have to collect.",
      "Transport, crane, food and extra work, charged to the right project on the same day.",
      "Mark site duty each day. Salary, advances and absence are counted, and site days go to project cost.",
      "Sales, profit, cash, receivables and stock value on one dashboard. The store keeper never sees accounts or profit.",
    ],
    faqs: [
      ["What is the difference between Solar CRM and Solar ERP?", "Solar CRM handles the customer side: leads, surveys, quotations and net billing. Solar ERP handles the company side: stock, purchase, project cost, accounts and payroll. You can use one or both."],
      ["Can it show the real profit of each project?", "Yes. Material, labour, transport and site expenses are all charged to the project, so you see planned cost, actual cost and profit side by side."],
      ["Can I try the Solar ERP myself?", "Yes. Open the live demo on this page. It has sample projects, so you can click everything without signing up."],
    ],
    demo: "solar-erp",
    video: { file: "solar-erp-software-demo", w: 720, h: 1280, sec: 130, date: "2026-12-22", points: ["Planned and actual cost of every project", "Live stock in every warehouse", "AI reminder before the work stops", "Serial number scan and issue to site", "Double Entry, attendance and payroll", "Which project made money, and which did not"] },
    audience: ["Solar EPC companies", "Solar installers", "Solar distributors", "Multi-city solar teams"],
  },
  {
    slug: "solar-pos-software", cat: "solar", icon: "cart", tag: "POS",
    name: "Solar Shop POS System", seoTitle: "Solar POS Software - Solar Shop Software",
    short: "Fast billing, barcode stock and daily closing for solar shops and retail counters.",
    problem: "Solar shops sell hundreds of SKUs, from panels to cables. Manual billing is slow, stock counts never match and daily closing takes hours.",
    features: ["Quick counter billing with barcode support", "Item-wise stock with min-level alerts", "Customer credit accounts and payments", "Supplier purchases and returns", "Daily closing and cash report", "Best-selling items and margin report"],
    audience: ["Solar shops", "Electrical stores", "Inverter & battery retailers"],
  },
  {
    slug: "solar-installment-software", cat: "solar", icon: "wallet", tag: "Installments",
    name: "Solar Installment Software", seoTitle: "Solar Installment Software - Solar Qist Software",
    short: "Solar systems on installments: complete KYC, monthly plans, payment reminders and recovery in one place.",
    problem: "The solar system is installed, but the installments do not come on time and the register does not show who is late. The customer stops answering, the guarantor's record is missing, and your money is stuck.",
    features: ["Customer and guarantor KYC", "Installment plan calculator", "Full payment schedule", "AI Workflow reminders", "WhatsApp reminders", "Payments and receipts", "Part and early payments", "Recovery record", "Promise to pay dates", "Double Entry accounts", "Late money by age", "Staff roles"],
    modules: [
      "CNIC, phone, address, guarantor and signed papers in one record. No plan starts until the papers are complete.",
      "Type price, advance, months and markup. The monthly installment is ready before the customer leaves.",
      "Every due date and balance for the whole plan, with paid, late and coming installments marked.",
      "Every morning: who will pay today, who is late and who promised to pay.",
      "The message is written for you with the customer's name, amount and days late.",
      "Receive cash, bank, JazzCash, Easypaisa or cheque and print the receipt. The balance updates by itself.",
      "Customers can pay less, more or everything at once. The schedule adjusts itself.",
      "Every call, visit and promise with date and staff name, next to the guarantor's number.",
      "Save the date a customer promised and get reminded on that day.",
      "Every sale, advance and installment posts by itself. See how much came in and how much is in the market.",
      "Late amounts in 30, 60 and over 60 days, plus the recovery rate of all installments.",
      "The cashier receives payments and the recovery officer sees late customers. Only the owner sees accounts and profit.",
    ],
    faqs: [
      ["Can I set my own markup and months?", "Yes. You choose the price, advance, months and markup for every plan, and the software calculates the monthly installment and the full schedule."],
      ["What happens when a customer pays only part of an installment?", "The part payment is saved with a receipt, and the remaining amount stays on that installment until it is paid."],
      ["Can I try the Solar Installment Software myself?", "Yes. Open the live demo on this page. It has sample customers, so you can click everything without signing up."],
    ],
    demo: "solar-installment",
    video: { file: "solar-installment-software-demo", w: 720, h: 1280, sec: 88, date: "2026-12-23", points: ["Customer and guarantor KYC", "Monthly installment and full schedule", "Who will pay today and who is late", "WhatsApp reminder and receipt", "Calls, visits and promises", "Double Entry accounts"] },
    audience: ["Solar installment sellers", "Solar installers", "Solar shops", "Finance partners"],
  },
  {
    slug: "solar-amc-software", cat: "solar", icon: "clipboard", tag: "AMC",
    name: "Solar AMC Management System", seoTitle: "Solar AMC Software - Annual Maintenance Contract",
    short: "Annual maintenance contracts, planned visits, technician jobs, complaints and renewals in one place.",
    problem: "The service date passes, the customer calls you first, and your name suffers. Then the contract ends and nobody renews it. Every missed renewal is lost income.",
    features: ["AMC contracts", "Visits planned for the year", "AI Workflow reminders", "WhatsApp messages", "Technician job on mobile", "Before and after photos", "Customer signature", "Visit report", "Complaint tickets", "Renewals", "Double Entry accounts", "Staff roles"],
    modules: [
      "System size, plan, fee, start date, end date and visits left for every customer on one screen.",
      "Choose a plan and all cleaning, inspection and testing dates of the year are set at once.",
      "Every morning: visits today, missed visits, contracts ending soon and complaints without a technician.",
      "Visit, renewal and payment messages are written for you with the customer's name, date and amount.",
      "The technician opens the job on a phone, sees the address and completes the checklist on site.",
      "Photos of the panels before and after cleaning are saved with the visit.",
      "The customer signs on the phone, so there is no question later about the visit.",
      "Checklist, photos, signature and output before and after in one report. Print it or save it as PDF.",
      "Create a ticket, send a technician and track it from new to solved, with full history.",
      "Contracts ending in 30 days, the income at risk, and a one-step renewal for the next year.",
      "Every contract, payment and visit cost posts by itself. See who has to pay and how much.",
      "Technicians see visits and complaints only. Only the owner sees accounts and profit.",
    ],
    faqs: [
      ["Can I make my own AMC plans?", "Yes. Plans, number of visits and prices are set for your company, and you can change the fee on every contract."],
      ["Does the technician need a computer?", "No. The checklist, photos and customer signature all work on a mobile phone at the site."],
      ["Can I try the Solar AMC software myself?", "Yes. Open the live demo on this page. It has sample contracts, so you can click everything without signing up."],
    ],
    demo: "solar-amc",
    video: { file: "solar-amc-software-demo", w: 720, h: 1280, sec: 84, date: "2026-12-23", points: ["Every contract with its dates and visits left", "All visits of the year planned", "Reminders before visits and renewals", "Checklist, photos and signature on site", "Complaint tickets until solved", "Double Entry accounts"] },
    audience: ["Solar installers", "O&M service companies", "Commercial solar sites"],
  },

  // D - Service / Parts
  {
    slug: "ev-workshop-software", cat: "service", icon: "wrench", tag: "Workshop",
    name: "EV Workshop Management System", seoTitle: "EV Workshop Software - EV Service Center Software",
    short: "Job cards, service history, parts used and mechanic performance for EV service centres.",
    problem: "EV repairs need motor, controller and battery history that normal workshops don't record. Without job cards, parts leak and repeat customers get inconsistent service.",
    features: ["Digital job cards with photos and complaints", "Vehicle service history by chassis number", "Parts issued against every job", "Mechanic assignment and job timing", "Service invoice and payment", "Service reminders to customers"],
    audience: ["EV workshops", "Brand service centres", "Multi-brand mechanics"],
  },
  {
    slug: "battery-warranty-software", cat: "service", icon: "battery", tag: "Warranty",
    name: "Battery Warranty Tracker", seoTitle: "Battery Warranty Software - Battery Health Software",
    short: "Battery serials, warranty periods, health checks, claims and replacements.",
    problem: "Battery is the most expensive part of an EV. Without serial-level warranty records, false claims and disputes eat into dealer and brand margins.",
    features: ["Battery serial registration at sale", "Warranty period and terms per model", "Health check log: voltage, cycles, capacity", "Claim intake, approval and replacement", "Supplier back-claim tracking", "Claim ratio and failure reports"],
    audience: ["EV brands", "Battery suppliers", "Dealers & service centres"],
  },
  {
    slug: "ev-spare-parts-software", cat: "service", icon: "package", tag: "Inventory",
    name: "EV Spare Parts Inventory System", seoTitle: "EV Spare Parts Software in Pakistan",
    short: "Part numbers, compatibility, stock alerts and counter sales for EV parts stores.",
    problem: "EV parts vary by model and supplier. Finding the right part, knowing what is in stock and reordering on time is hard without a proper parts catalogue.",
    features: ["Part catalogue with model compatibility", "Barcode stock in, stock out", "Low-stock and reorder alerts", "Counter sale and workshop issue", "Supplier purchase and returns", "Fast and slow moving parts report"],
    audience: ["EV parts stores", "Workshops", "Brand parts depots"],
  },

  // E - Rickshaw
  {
    slug: "e-rickshaw-manufacturing-software", cat: "rickshaw", icon: "rickshaw", tag: "Manufacturing",
    name: "E-Rickshaw Manufacturing ERP", seoTitle: "E-Rickshaw Manufacturing Software - Loader Rickshaw Assembly",
    short: "Production, parts, chassis numbers, dealers and warranty for e-rickshaw and loader manufacturers.",
    problem: "E-rickshaw makers assemble passenger and loader rickshaws from many imported and local parts. Without a system, parts run short, chassis and motor numbers get mixed up and dealer orders are hard to track.",
    features: ["Bill of materials per rickshaw model", "Parts stock and purchase orders", "Production line and batch tracking", "Chassis, motor and battery number registry", "Dealer orders, dispatch and invoicing", "Warranty claims by chassis number"],
    audience: ["E-rickshaw manufacturers", "Loader rickshaw assemblers", "CKD / SKD assembly plants"],
  },
  {
    slug: "e-rickshaw-rental-software", cat: "rickshaw", icon: "rickshaw", tag: "Rental",
    name: "Rickshaw Rental Management System", seoTitle: "E-Rickshaw Rental Software - Rickshaw Fleet & Driver Management",
    short: "Daily rent, drivers, battery swaps and earnings for e-rickshaw rental and fleet owners.",
    problem: "Rickshaw rental owners hand out passenger and loader rickshaws to drivers on daily rent. Collections, missed payments, battery swaps and repairs are hard to track on paper or WhatsApp.",
    features: ["Driver onboarding with CNIC and guarantor", "Daily or weekly rent collection", "Missed payment and dues alerts", "Battery swap and charging log", "Maintenance schedule and repair costs", "Earning per rickshaw dashboard"],
    audience: ["Rickshaw rental owners", "E-rickshaw fleet operators", "Loader rickshaw fleets"],
  },

  // F - Charging / Fleet / App
  {
    slug: "ev-charging-station-software", cat: "charging", icon: "zap", tag: "Charging",
    name: "EV Charging Station Software", seoTitle: "EV Charging Station Software in Pakistan",
    short: "Chargers, sessions, kWh billing, bookings and station revenue in one dashboard.",
    problem: "Charging station owners need to know which chargers are free, how many units were sold and what each session earned. Manual meter readings don't scale.",
    features: ["Charger status: available, charging, offline", "Session log with kWh and duration", "Per-unit and per-minute billing in PKR", "Slot booking for drivers", "Multi-station owner dashboard", "Energy cost vs revenue report"],
    audience: ["Charging station owners", "Petrol pumps adding EV", "Malls & parking operators"],
  },
  {
    slug: "battery-swap-station-software", cat: "charging", icon: "swap", tag: "Swapping",
    name: "Battery Swap Station Management", seoTitle: "Battery Swap Station Software",
    short: "Battery pool, swap transactions, rider subscriptions and charge status per station.",
    problem: "Swap stations live or die on battery availability. Without tracking every battery's location, charge and cycle count, riders wait and batteries go missing.",
    features: ["Battery pool with serial and charge status", "Swap transaction in seconds", "Rider plans: per-swap or monthly", "Station-wise stock of charged batteries", "Battery cycles and health tracking", "Swaps per hour and revenue report"],
    video: { file: "ebike-rental-battery-swap-demo", w: 1280, h: 720, sec: 82, date: "2026-12-22", points: ["Control room with live fleet map", "Bike tracking and battery swap", "Rentals and subscriptions", "Stations, maintenance and parts", "Daily accounts, HR shifts and alerts"] },
    audience: ["Swap station networks", "Delivery fleet operators", "EV brands"],
  },
  {
    slug: "ev-delivery-fleet-software", cat: "charging", icon: "truck", tag: "Fleet",
    name: "EV Fleet Management System", seoTitle: "EV Delivery Fleet Software",
    short: "Riders, vehicles, routes, charging and delivery performance for EV fleets.",
    problem: "Delivery companies switching to EVs must plan around range and charging. Rider performance, vehicle health and costs need one clear view.",
    features: ["Vehicle and rider assignment", "Daily routes and delivery count", "Charge level and charging stops", "Maintenance alerts per vehicle", "Rider attendance and payouts", "Cost per delivery dashboard"],
    audience: ["Courier companies", "Food & grocery delivery", "Last-mile logistics"],
  },
  {
    slug: "ev-taxi-software", cat: "charging", icon: "navigation", tag: "Ride App",
    name: "EV Ride-Hailing App", seoTitle: "EV Taxi Software - Bike Taxi / Ride Software",
    short: "Rider app, driver app and admin panel for EV bike-taxi and ride-hailing services.",
    problem: "Launching an EV ride service needs a rider app, driver app and an admin panel that work together. Building from scratch takes months.",
    features: ["Rider app: book, track and pay", "Driver app: accept rides and earnings", "Fare rules by distance and time", "Live map and ride tracking", "Driver verification and ratings", "Admin dashboard with commissions"],
    audience: ["Bike taxi startups", "EV ride-hailing", "City transport operators"],
  },
  {
    slug: "ev-charging-finder-app", cat: "charging", icon: "map", tag: "Driver App",
    name: "EV Charging Finder App", seoTitle: "EV Charging Finder App - Driver App",
    short: "A driver app to find nearby chargers, check availability and navigate there.",
    problem: "EV drivers in Pakistan still struggle to find working chargers. A branded finder app builds loyalty and sends traffic to your stations.",
    features: ["Map of nearby charging stations", "Charger type, price and availability", "Navigate with Google Maps", "Book a slot and get reminders", "Station reviews and photos", "Your brand, your app"],
    audience: ["Charging networks", "EV brands", "Auto clubs & communities"],
  },
  {
    slug: "ev-gps-tracking-software", cat: "charging", icon: "crosshair", tag: "Telematics",
    name: "EV GPS Tracker & Telematics", seoTitle: "EV GPS Tracking Software - EV Telematics Software",
    short: "Live location, geo-fences, trip history, battery data and theft alerts for EVs.",
    problem: "Rental, installment and fleet EVs are valuable assets on the road. Owners need live location, trip history and alerts when something goes wrong.",
    features: ["Live vehicle location on map", "Trip history and playback", "Geo-fence and over-speed alerts", "Battery and range data (supported devices)", "Remote immobilise (supported devices)", "Fleet reports and alerts log"],
    audience: ["Rental & installment companies", "Fleet owners", "EV brands"],
  },

  // G - Events
  {
    slug: "ev-events-booking-software", cat: "events", icon: "ticket", tag: "Events",
    name: "EV Event Booking System", seoTitle: "EV Events Booking Software",
    short: "Registrations, tickets, exhibitor stalls and test-drive slots for EV expos and events.",
    problem: "EV expos and test-drive days need registrations, stall bookings and check-ins. Google Forms and spreadsheets fall apart on event day.",
    features: ["Event page with online registration", "Paid and free tickets with QR codes", "Exhibitor stall booking", "Test-drive slot scheduling", "QR check-in on event day", "Attendee and lead export for exhibitors"],
    audience: ["Event organisers", "EV brands", "Associations & expos"],
  },
];

// Category photos (free licence from Pexels, compressed WebP in public/assets/img/<id>.webp and <id>-sm.webp).
export const photos = {
  ebike: { pos: "25% center", alt: "Electric scooter with delivery box", credit: "https://www.pexels.com/photo/10595957/" },
  crm: { pos: "40% center", alt: "Sales team with headsets and laptops at a desk", credit: "https://www.pexels.com/photo/7682087/" },
  car: { pos: "45% center", alt: "White electric car on the road", credit: "https://www.pexels.com/photo/11099563/" },
  solar: { pos: "80% center", alt: "Solar panels on a house roof", credit: "https://www.pexels.com/photo/17762230/" },
  service: { pos: "40% center", alt: "Mechanic repairing a motorbike in a workshop", credit: "https://www.pexels.com/photo/3822836/" },
  rickshaw: { pos: "62% center", alt: "Green and yellow auto rickshaw on the road", credit: "https://www.pexels.com/photo/67183/" },
  charging: { pos: "85% center", alt: "Electric car plugged into a charger", credit: "https://www.pexels.com/photo/3846205/" },
  events: { pos: "50% center", alt: "Visitors at a trade show exhibition", credit: "https://www.pexels.com/photo/35138560/" },
};

// Sample data for the "screenshot" mockups on software pages (drawn in HTML/CSS, no image files).
export const screens = {
  ebike: {
    kpis: [["Today's Sales", "Rs 1.84M"], ["Units Sold", "18"], ["Due This Week", "42"]],
    cols: ["Customer", "Model", "Chassis No.", "Amount", "Status"],
    rows: [["Ahmed Khan", "X2 Pro", "EVX2-10482", "Rs 245,000", "Paid"], ["Sana Riaz", "S1 City", "EVS1-20931", "Rs 18,500/mo", "Due"], ["Bilal Malik", "X2 Pro", "EVX2-10477", "Rs 245,000", "Paid"], ["Usman Ali", "Cargo L", "EVCL-30115", "Rs 21,000/mo", "Overdue"]],
  },
  crm: {
    kpis: [["New Leads", "86"], ["AI Replies Today", "214"], ["Follow-ups Due", "19"]],
    cols: ["Customer", "Source", "Interested In", "Handled By", "Status"],
    rows: [["Ahmed Khan", "WhatsApp", "X2 Pro", "AI Agent", "Booked"], ["Sana Riaz", "Facebook", "S1 City", "AI Agent", "Due"], ["Bilal Malik", "Website", "10 kW solar", "Hina", "Quoted"], ["Usman Ali", "Walk-in", "Cargo L", "Kashif", "Done"]],
  },
  car: {
    kpis: [["Open Leads", "64"], ["Test Drives", "12"], ["Bookings", "7"]],
    cols: ["Customer", "Vehicle", "Stage", "Value", "Status"],
    rows: [["Hamza Qureshi", "EV Sedan", "Test drive", "Rs 9.2M", "Booked"], ["Ayesha Noor", "EV SUV", "Quotation", "Rs 12.5M", "Due"], ["Faisal Iqbal", "EV Hatch", "Delivered", "Rs 6.8M", "Paid"], ["Rabia Shah", "EV SUV", "Lease", "Rs 210k/mo", "Due"]],
  },
  solar: {
    kpis: [["Pipeline", "Rs 12.4M"], ["Leads", "248"], ["Projects", "32"]],
    cols: ["Client", "System", "City", "Value", "Status"],
    rows: [["Green Textiles", "50 kW", "Faisalabad", "Rs 6.1M", "Installed"], ["Dr. Saima", "10 kW", "Lahore", "Rs 1.35M", "Survey"], ["City School", "25 kW", "Multan", "Rs 3.2M", "Due"], ["Hotel Grand", "80 kW", "Islamabad", "Rs 9.8M", "Paid"]],
  },
  service: {
    kpis: [["Open Jobs", "23"], ["Parts Issued", "118"], ["Claims", "5"]],
    cols: ["Job / Serial", "Vehicle", "Work", "Amount", "Status"],
    rows: [["JC-2041", "X2 Pro", "Controller repair", "Rs 6,500", "Done"], ["BT-88012", "S1 City", "Battery claim", "Warranty", "Approved"], ["JC-2042", "Cargo L", "Brake service", "Rs 2,200", "Due"], ["JC-2043", "Rickshaw R3", "Motor check", "Rs 3,800", "Paid"]],
  },
  rickshaw: {
    kpis: [["Fleet", "36"], ["On Road", "31"], ["Today", "Rs 86k"]],
    cols: ["Rickshaw", "Driver", "Type", "Collection", "Status"],
    rows: [["LHR-R-114", "Asif", "Passenger", "Rs 2,800", "Paid"], ["LHR-L-022", "Naveed", "Loader", "Rs 3,400", "Paid"], ["LHR-R-117", "Shahid", "Passenger", "Rs 2,800", "Due"], ["LHR-L-025", "Kamran", "Loader", "Charging", "Idle"]],
  },
  charging: {
    kpis: [["Chargers Online", "12"], ["Sessions Today", "148"], ["Energy", "2.9 MWh"]],
    cols: ["Station / Unit", "Driver", "kWh", "Amount", "Status"],
    rows: [["DHA Phase 6 · C2", "LEB-4412", "18.4", "Rs 1,290", "Charging"], ["Gulberg · C1", "ICT-0921", "32.0", "Rs 2,240", "Paid"], ["Swap · Bay 4", "Rider 118", "Swap", "Rs 350", "Paid"], ["Motorway · C3", "LEC-7730", "41.6", "Rs 2,910", "Due"]],
  },
  events: {
    kpis: [["Registrations", "1,240"], ["Exhibitors", "38"], ["Test Drives", "210"]],
    cols: ["Attendee", "Ticket", "Slot", "Amount", "Status"],
    rows: [["Imran Butt", "VIP", "Day 1 · 11:00", "Rs 5,000", "Paid"], ["Green Motors", "Stall B12", "Both days", "Rs 150,000", "Paid"], ["Maryam Ali", "Visitor", "Day 2 · 15:30", "Free", "Booked"], ["Zain Ahmed", "Test drive", "Day 1 · 14:00", "Free", "Due"]],
  },
};

// Case studies. draft: true keeps the page out of Google until the text is final.
export const caseStudies = [
  {
    slug: "okla-pakistan", client: "Okla Pakistan", draft: true,
    software: "ebike-showroom-software-pakistan",
    summary: "How Okla Pakistan runs its EV business on EVMandi software.",
    // Ali will replace the text below with the real story.
    challenge: "[To be written] What problems did Okla Pakistan face before using EVMandi? For example: stock, sales, installments or dealer tracking.",
    solution: "[To be written] Which EVMandi software did they start using, and how was it set up for their team?",
    results: [["[Result 1]", "e.g. hours saved per week"], ["[Result 2]", "e.g. faster installment recovery"], ["[Result 3]", "e.g. all branches in one dashboard"]],
    quote: "[Client quote to be added]",
    quoteBy: "[Name, title], Okla Pakistan",
  },
];
