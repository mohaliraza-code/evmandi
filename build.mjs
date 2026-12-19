// Static site generator for EV Mandi. No dependencies: `node build.mjs`
// Writes public/index.html, one page per software (public/<slug>/index.html) and public/sitemap.xml.
import { mkdirSync, writeFileSync, rmSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { site, categories, software } from "./src/data.mjs";
import { icon, whatsappSvg } from "./src/icons.mjs";

const OUT = "public";
const catById = Object.fromEntries(categories.map((c) => [c.id, c]));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
const year = new Date().getFullYear();

function head({ title, description, path, root }) {
  const url = site.url + path;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta name="theme-color" content="#04110b">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${root}assets/styles.css">
</head>`;
}

const logo = (root) => `<a class="logo" href="${root}" aria-label="EVMandi home">
  <span class="logo-mark">${icon("zap", 18)}</span>
  <span class="logo-text"><b>EV</b>Mandi<small>Pakistan's EV Software Marketplace</small></span>
</a>`;

function nav(root, dark = true) {
  return `<header class="nav ${dark ? "nav-dark" : ""}" id="top">
  <div class="wrap nav-in">
    ${logo(root)}
    <nav class="nav-links" aria-label="Main">
      <a href="${root}#software">Software</a>
      <a href="${root}#categories">Categories</a>
      <a href="${root}#how">How it works</a>
      <a href="${root}#why">Why EVMandi</a>
      <a href="${root}#custom">Custom Software</a>
    </nav>
    <div class="nav-cta">
      <a class="btn btn-ghost btn-sm hide-sm" href="${wa("Assalam o Alaikum, I want to know more about EVMandi software.")}" target="_blank" rel="noopener">${whatsappSvg(16)} WhatsApp</a>
      <a class="btn btn-primary btn-sm" href="${root}#demo">Get Demo ${icon("arrow", 16)}</a>
      <button class="nav-toggle" aria-label="Open menu" aria-expanded="false">${icon("menu", 22)}</button>
    </div>
  </div>
</header>`;
}

function footer(root) {
  const cols = categories.map((c) => {
    const items = software.filter((s) => s.cat === c.id).slice(0, 6);
    return `<div><h4>${esc(c.name)}</h4>${items.map((s) => `<a href="${root}${s.slug}/">${esc(s.name.replace(/ Software$/, ""))}</a>`).join("")}</div>`;
  }).join("");
  return `<footer class="footer">
  <div class="wrap">
    <div class="footer-top">
      <div class="footer-brand">
        ${logo(root)}
        <p class="footer-tag">${esc(site.footerTagline)}</p>
        <p class="muted">Home par, Google par, WhatsApp par.</p>
        <a class="btn btn-primary btn-sm" href="${wa("Assalam o Alaikum, I want a demo of EVMandi software.")}" target="_blank" rel="noopener">${whatsappSvg(16)} Chat on WhatsApp</a>
      </div>
      <div class="footer-cols">${cols}</div>
    </div>
    <div class="footer-bottom">
      <span>© ${year} EVMandi. Made in Pakistan for a greener future.</span>
      <span class="pay">Pay in PKR: JazzCash · Easypaisa · Bank Transfer</span>
    </div>
  </div>
</footer>
<a class="wa-float" href="${wa("Assalam o Alaikum, I need EV software.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${whatsappSvg(26)}</a>
<script src="${root}assets/main.js" defer></script>
</body>
</html>`;
}

function card(s, root) {
  const c = catById[s.cat];
  return `<a class="card reveal" href="${root}${s.slug}/" data-cat="${s.cat}" data-search="${esc((s.name + " " + s.short + " " + s.tag + " " + c.name).toLowerCase())}">
  <div class="card-top">
    <span class="card-ico">${icon(s.icon, 22)}</span>
    <span class="chip">${esc(s.tag)}</span>
  </div>
  <h3>${esc(s.name)}</h3>
  <p>${esc(s.short)}</p>
  <div class="card-foot">
    <span class="card-cat">${icon(c.icon, 14)} ${esc(c.name)}</span>
    <span class="card-link">View details ${icon("arrow", 16)}</span>
  </div>
</a>`;
}

function heroVisual() {
  const bars = [38, 52, 44, 66, 58, 74, 62, 86, 70, 92, 80, 96];
  return `<div class="hero-visual" aria-hidden="true">
  <div class="orbit orbit-1"></div><div class="orbit orbit-2"></div>
  <div class="dash">
    <div class="dash-bar"><span></span><span></span><span></span><em>evmandi.com / dashboard</em></div>
    <div class="dash-body">
      <aside class="dash-side">
        <i class="on">${icon("grid", 16)}</i><i>${icon("bike", 16)}</i><i>${icon("sun", 16)}</i><i>${icon("zap", 16)}</i><i>${icon("wrench", 16)}</i>
      </aside>
      <div class="dash-main">
        <div class="dash-head"><b>eBike Showroom</b><span class="live"><i></i> Live</span></div>
        <div class="kpis">
          <div><small>Today's Sales</small><b>Rs 1.84M</b><em class="up">+12.4%</em></div>
          <div><small>Units Sold</small><b>18</b><em class="up">+3</em></div>
          <div><small>Qist Due</small><b>42</b><em>this week</em></div>
        </div>
        <div class="chart">${bars.map((h, i) => `<span style="--h:${h}%;--d:${i * 60}ms"></span>`).join("")}</div>
        <div class="rows">
          <div><span class="av">AK</span><b>Ahmed K.</b><em>Model X2 · Cash</em><span class="pill ok">Paid</span></div>
          <div><span class="av">SR</span><b>Sana R.</b><em>Model S1 · Qist 12m</em><span class="pill warn">Qist</span></div>
          <div><span class="av">BM</span><b>Bilal M.</b><em>Model X2 · Cash</em><span class="pill ok">Paid</span></div>
        </div>
      </div>
    </div>
  </div>
  <div class="float f1"><span class="fi">${icon("zap", 18)}</span><div><b>EV Charging Station</b><small>12 chargers online</small></div></div>
  <div class="float f2"><span class="fi">${icon("sun", 18)}</span><div><b>Solar CRM</b><small>248 leads · 32 projects</small></div></div>
  <div class="float f3"><span class="fi">${icon("rickshaw", 18)}</span><div><b>E-Rickshaw Fleet</b><small>Rs 86k collected today</small></div></div>
  <div class="float f4"><span class="fi">${icon("battery", 18)}</span><div><b>Battery Warranty</b><small>${icon("check", 12)} Claim approved</small></div></div>
</div>`;
}

function homePage() {
  const root = "";
  const tabs = [`<button class="tab active" data-filter="all" role="tab" aria-selected="true">${icon("grid", 16)} All <span>${software.length}</span></button>`]
    .concat(categories.map((c) => `<button class="tab" data-filter="${c.id}" role="tab" aria-selected="false">${icon(c.icon, 16)} ${esc(c.name)} <span>${software.filter((s) => s.cat === c.id).length}</span></button>`))
    .join("");

  const catTiles = categories.map((c) => {
    const n = software.filter((s) => s.cat === c.id).length;
    return `<a class="cat-tile reveal" href="#${c.id}" data-jump="${c.id}">
      <span class="cat-ico">${icon(c.icon, 26)}</span>
      <h3>${esc(c.long)}</h3>
      <p>${esc(c.blurb)}</p>
      <span class="cat-n">${n} software ${icon("arrow", 14)}</span>
    </a>`;
  }).join("") + `<a class="cat-tile cat-custom reveal" href="#custom">
      <span class="cat-ico">${icon("sparkles", 26)}</span>
      <h3>Apni Marzi Ka Software</h3>
      <p>Don't see your business here? We build it for you.</p>
      <span class="cat-n">Talk to us ${icon("arrow", 14)}</span>
    </a>`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "EV Software in Pakistan",
    itemListElement: software.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.seoTitle, url: `${site.url}/${s.slug}/` })),
  };

  return `${head({
    title: "EVMandi - Pakistan's First EV Software Marketplace | eBike, Rickshaw, Car, Solar",
    description: `EV software for Pakistan: eBike showroom, qist, rental, EV car, e-rickshaw, solar CRM/ERP/POS, charging station, fleet and more. ${software.length} solutions, one place. Free demo.`,
    path: "/",
    root,
  })}
<body>
<div class="topline"><div class="wrap">${icon("sparkles", 14)} <span>${esc(site.topline)}</span> <a href="#custom">Banwayen ${icon("arrow", 14)}</a></div></div>
${nav(root)}
<main>
<section class="hero">
  <div class="hero-bg"><div class="glow g1"></div><div class="glow g2"></div><div class="gridlines"></div></div>
  <div class="wrap hero-in">
    <div class="hero-copy">
      <span class="badge">${icon("zap", 14)} Made for Pakistan · EV + Solar + Energy</span>
      <h1>${esc(site.h1a)}<br><span class="grad">${esc(site.h1b)}</span></h1>
      <h2 class="hero-h2">${esc(site.h2)}<br><span>${esc(site.h2sub)}</span></h2>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="#software">Explore Software ${icon("arrow", 18)}</a>
        <a class="btn btn-glass btn-lg" href="#demo">${icon("play", 18)} Free Demo Len</a>
      </div>
      <ul class="hero-trust">
        <li>${icon("check", 14)} Cloud based</li>
        <li>${icon("check", 14)} Pricing in PKR</li>
        <li>${icon("check", 14)} Urdu & English support</li>
      </ul>
    </div>
    ${heroVisual()}
  </div>
  <div class="wrap">
    <div class="vehicles">
      <div><span>${icon("bike", 22)}</span><b>2-Wheel</b><small>eBike · Scooter</small></div>
      <div><span>${icon("rickshaw", 22)}</span><b>3-Wheel</b><small>Rickshaw · Loader</small></div>
      <div><span>${icon("car", 22)}</span><b>4-Wheel</b><small>EV Car · Fleet</small></div>
      <div><span>${icon("sun", 22)}</span><b>Solar</b><small>CRM · ERP · POS</small></div>
    </div>
  </div>
</section>

<section class="stats">
  <div class="wrap stats-in">
    <div><b data-count="${software.length}">${software.length}</b><span>Software solutions</span></div>
    <div><b data-count="${categories.length}">${categories.length}</b><span>Business categories</span></div>
    <div><b>3</b><span>Vehicle types: 2W, 3W, 4W</span></div>
    <div><b>1</b><span>Marketplace for all</span></div>
  </div>
</section>

<section class="section" id="software">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">Software Marketplace</span>
      <h2>${esc(site.h3)}</h2>
      <p>Pick your business category and open any software to see features, who it's for and book a free demo.</p>
    </div>
    <div class="toolbar">
      <div class="tabs" role="tablist" aria-label="Software categories">${tabs}</div>
      <label class="search">${icon("search", 18)}<input type="search" placeholder="Search software, e.g. qist, solar, rental" aria-label="Search software"></label>
    </div>
    <div class="cat-intro" aria-live="polite"></div>
    <div class="grid" id="grid">${software.map((s) => card(s, root)).join("")}</div>
    <p class="empty" hidden>No software matches your search. <a href="#custom">Ask us to build it</a>.</p>
  </div>
</section>

<section class="section section-alt" id="categories">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">Browse by Category</span>
      <h2>Har EV business ke liye alag category</h2>
      <p>From a single eBike showroom to a national charging network, every category is built around how Pakistani EV businesses actually work.</p>
    </div>
    <div class="cat-grid">${catTiles}</div>
  </div>
</section>

<section class="section" id="how">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">How it works</span>
      <h2>Software chunein, demo len, aaj hi shuru karein</h2>
    </div>
    <div class="steps">
      <div class="step reveal"><span class="step-n">01</span>${icon("search", 26)}<h3>Choose your software</h3><p>Browse by category and open the software that fits your business.</p></div>
      <div class="step reveal"><span class="step-n">02</span>${icon("play", 26)}<h3>Free live demo</h3><p>We show it running with your own products, prices and workflow.</p></div>
      <div class="step reveal"><span class="step-n">03</span>${icon("sliders", 26)}<h3>Setup & training</h3><p>We load your data, set up branches and train your team in Urdu or English.</p></div>
      <div class="step reveal"><span class="step-n">04</span>${icon("zap", 26)}<h3>Go live</h3><p>Start selling and tracking from day one, on mobile and desktop.</p></div>
    </div>
  </div>
</section>

<section class="section section-dark" id="why">
  <div class="hero-bg"><div class="glow g3"></div><div class="gridlines"></div></div>
  <div class="wrap">
    <div class="sec-head light">
      <span class="eyebrow">Why EVMandi</span>
      <h2>Built for Pakistan's EV market, not copied from abroad</h2>
    </div>
    <div class="why">
      <div class="why-i reveal">${icon("wallet", 24)}<h3>PKR pricing & qist</h3><p>Installments, udhaar and PKR billing are built in, not bolted on.</p></div>
      <div class="why-i reveal">${icon("headset", 24)}<h3>Local support</h3><p>Real people on WhatsApp and phone, in Urdu and English.</p></div>
      <div class="why-i reveal">${icon("cloud", 24)}<h3>Cloud + mobile</h3><p>Run your showroom, workshop or station from any phone or laptop.</p></div>
      <div class="why-i reveal">${icon("download", 24)}<h3>Your data, your control</h3><p>Export your records any time. Your business data stays yours.</p></div>
      <div class="why-i reveal">${icon("shield", 24)}<h3>Secure by default</h3><p>Role-based access for owners, managers and staff.</p></div>
      <div class="why-i reveal">${icon("sliders", 24)}<h3>Apni marzi ka software</h3><p>Need something different? We customise or build it for you.</p></div>
    </div>
  </div>
</section>

<section class="section" id="custom">
  <div class="wrap">
    <div class="cta-band reveal" id="demo">
      <div class="cta-copy">
        <span class="eyebrow light">Custom Software</span>
        <h2>Apna EV Business Software Banwayen</h2>
        <p>${esc(site.topline)}. Free demo and consultation, then a plan that fits your budget.</p>
        <div class="hero-actions">
          <a class="btn btn-white btn-lg" href="${wa("Assalam o Alaikum, I want a free demo of EVMandi software.")}" target="_blank" rel="noopener">${whatsappSvg(18)} Demo on WhatsApp</a>
          <a class="btn btn-glass btn-lg" href="mailto:${site.email}">Email us</a>
        </div>
      </div>
      <ul class="cta-list">
        <li>${icon("check", 16)} Free demo, no commitment</li>
        <li>${icon("check", 16)} Your logo, your workflow</li>
        <li>${icon("check", 16)} Setup and staff training included</li>
        <li>${icon("check", 16)} Pay in PKR: JazzCash, Easypaisa, bank</li>
      </ul>
    </div>
  </div>
</section>
</main>
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
${footer(root)}`;
}

function softwarePage(s) {
  const root = "../";
  const c = catById[s.cat];
  const related = software.filter((x) => x.cat === s.cat && x.slug !== s.slug).concat(software.filter((x) => x.cat !== s.cat)).slice(0, 3);
  const demoMsg = `Assalam o Alaikum, I want a demo of ${s.name}.`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: s.seoTitle,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android, iOS",
    description: s.short,
    url: `${site.url}/${s.slug}/`,
    areaServed: "PK",
    offers: { "@type": "Offer", priceCurrency: "PKR", availability: "https://schema.org/InStock" },
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "EVMandi", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: c.long, item: `${site.url}/#${c.id}` },
      { "@type": "ListItem", position: 3, name: s.name, item: `${site.url}/${s.slug}/` },
    ],
  };
  const mockRows = s.features.slice(0, 4);

  return `${head({
    title: `${s.seoTitle} | EVMandi`,
    description: `${s.short} ${s.seoTitle} by EVMandi. Free demo, PKR pricing, Urdu & English support.`,
    path: `/${s.slug}/`,
    root,
  })}
<body>
${nav(root)}
<main>
<section class="hero hero-sm">
  <div class="hero-bg"><div class="glow g1"></div><div class="glow g2"></div><div class="gridlines"></div></div>
  <div class="wrap hero-in">
    <div class="hero-copy">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${root}">Home</a><span>/</span><a href="${root}#${c.id}">${esc(c.long)}</a><span>/</span><b>${esc(s.name)}</b></nav>
      <span class="badge">${icon(s.icon, 14)} ${esc(c.name)} · ${esc(s.tag)}</span>
      <h1>${esc(s.seoTitle)}</h1>
      <p class="lead">${esc(s.short)}</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="${wa(demoMsg)}" target="_blank" rel="noopener">${whatsappSvg(18)} Demo Len</a>
        <a class="btn btn-glass btn-lg" href="#features">See features ${icon("arrow", 18)}</a>
      </div>
      <ul class="hero-trust">
        <li>${icon("check", 14)} Free live demo</li>
        <li>${icon("check", 14)} PKR pricing</li>
        <li>${icon("check", 14)} Setup & training</li>
      </ul>
    </div>
    <div class="hero-visual small" aria-hidden="true">
      <div class="dash">
        <div class="dash-bar"><span></span><span></span><span></span><em>evmandi.com / ${esc(s.slug.split("-").slice(0, 3).join("-"))}</em></div>
        <div class="dash-body">
          <aside class="dash-side"><i class="on">${icon(s.icon, 16)}</i><i>${icon("grid", 16)}</i><i>${icon("users", 16)}</i><i>${icon("wallet", 16)}</i></aside>
          <div class="dash-main">
            <div class="dash-head"><b>${esc(s.name)}</b><span class="live"><i></i> Live</span></div>
            <div class="checks">${mockRows.map((f) => `<div>${icon("check", 14)}<span>${esc(f)}</span></div>`).join("")}</div>
            <div class="chart short">${[40, 62, 50, 78, 66, 90, 84].map((h, i) => `<span style="--h:${h}%;--d:${i * 60}ms"></span>`).join("")}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap two-col">
    <div class="reveal">
      <span class="eyebrow">The problem</span>
      <h2>Why you need ${esc(s.name)}</h2>
      <p class="big">${esc(s.problem)}</p>
    </div>
    <div class="who reveal">
      <h3>Who is it for?</h3>
      <ul>${s.audience.map((a) => `<li>${icon("check", 16)} ${esc(a)}</li>`).join("")}</ul>
      <a class="btn btn-primary" href="${wa(demoMsg)}" target="_blank" rel="noopener">${whatsappSvg(16)} Ask on WhatsApp</a>
    </div>
  </div>
</section>

<section class="section section-alt" id="features">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">Features</span>
      <h2>Everything you need, in one place</h2>
    </div>
    <div class="feat-grid">${s.features.map((f, i) => `<div class="feat reveal"><span class="feat-n">${String(i + 1).padStart(2, "0")}</span>${icon("check", 18)}<p>${esc(f)}</p></div>`).join("")}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="cta-band reveal">
      <div class="cta-copy">
        <span class="eyebrow light">Free demo</span>
        <h2>See ${esc(s.name)} with your own data</h2>
        <p>Send us a message and we will set up a live demo for your business. Pricing in PKR, plans for every size.</p>
        <div class="hero-actions">
          <a class="btn btn-white btn-lg" href="${wa(demoMsg)}" target="_blank" rel="noopener">${whatsappSvg(18)} Demo Len</a>
          <a class="btn btn-glass btn-lg" href="${root}#software">Browse all software</a>
        </div>
      </div>
      <ul class="cta-list">
        <li>${icon("check", 16)} Cloud + mobile access</li>
        <li>${icon("check", 16)} Urdu & English support</li>
        <li>${icon("check", 16)} Export your data any time</li>
        <li>${icon("check", 16)} Customise to your workflow</li>
      </ul>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">Related</span><h2>You may also need</h2></div>
    <div class="grid grid-3">${related.map((r) => card(r, root)).join("")}</div>
  </div>
</section>
</main>
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
<script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>
${footer(root)}`;
}

// ---- write output ----
mkdirSync(OUT, { recursive: true });
// Remove old generated software folders (keep assets).
for (const d of readdirSync(OUT, { withFileTypes: true })) {
  if (d.isDirectory() && d.name !== "assets") rmSync(join(OUT, d.name), { recursive: true, force: true });
}
writeFileSync(join(OUT, "index.html"), homePage());
for (const s of software) {
  if (!catById[s.cat]) throw new Error(`Unknown category ${s.cat} on ${s.slug}`);
  mkdirSync(join(OUT, s.slug), { recursive: true });
  writeFileSync(join(OUT, s.slug, "index.html"), softwarePage(s));
}
const urls = ["/", ...software.map((s) => `/${s.slug}/`)];
writeFileSync(join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${site.url}${u}</loc></url>`).join("\n")}
</urlset>
`);
writeFileSync(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
if (!existsSync(join(OUT, "assets", "styles.css"))) console.warn("warning: public/assets/styles.css missing");
console.log(`Built ${software.length} software pages + home page into ${OUT}/`);
