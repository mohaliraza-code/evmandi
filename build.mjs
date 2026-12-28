// Static site generator for EV Mandi. No dependencies: `node build.mjs`
// Writes public/index.html, one page per software (public/<slug>/index.html), public/login/,
// public/assets/i18n.js and public/sitemap.xml.
import { mkdirSync, writeFileSync, rmSync, readdirSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { site, categories, software, clients, news, screens, caseStudies, photos } from "./src/data.mjs";
import { icon, whatsappSvg } from "./src/icons.mjs";
import { strings, T, en } from "./src/i18n.mjs";
import { posts } from "./src/blog.mjs";
import { tools, toolLinks, toolStrings } from "./src/tools.mjs";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
Object.assign(strings, toolStrings);
// Cache-busting: browsers keep CSS/JS for a week (.htaccess), so every change gets a new ?v=.
const VER = createHash("md5").update(readFileSync("public/assets/styles.css")).update(readFileSync("public/assets/main.js")).update(readFileSync("public/assets/tools.js")).update(JSON.stringify(strings)).digest("hex").slice(0, 8);

const OUT = "public";
const catById = Object.fromEntries(categories.map((c) => [c.id, c]));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
const year = new Date().getFullYear();
const countIn = (id) => software.filter((s) => s.cat === id).length;
const fmtDate = (d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function head({ title, description, path, root, noindex = false }) {
  const url = site.url + path;
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${noindex ? '<meta name="robots" content="noindex">\n' : ""}<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="EVMandi - Pakistan's No 1 EV Marketplace">
<meta property="og:image" content="${site.url}/assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#04110b">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Nastaliq+Urdu:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${root}assets/styles.css?v=${VER}">
<script>try{if(localStorage.getItem("evm-lang")==="ur"){document.documentElement.lang="ur";document.documentElement.dir="rtl";}}catch(e){}</script>
</head>`;
}

// Brand mark from Ali's logo: price tag ("Mandi") with a lightning bolt ("EV").
let markN = 0;
const brandMark = (size = 40) => {
  const id = `evm-m${++markN}`;
  return `<svg class="brand-mark" width="${size}" height="${size}" viewBox="3 6 35 28" aria-hidden="true"><defs><mask id="${id}"><rect x="0" y="0" width="40" height="40" fill="#fff"/><circle cx="12.5" cy="20" r="2.6" fill="#000"/><path d="M27 10.5 18.8 21.8h5.6l-1.8 8.2L31 18.2h-5.8l1.8-7.7Z" fill="#000"/></mask></defs><path d="M5 20 15.5 8h17.5a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H15.5Z" fill="#22A45D" stroke="#22A45D" stroke-width="3" stroke-linejoin="round" mask="url(#${id})"/></svg>`;
};

const logo = (root) => `<a class="logo" href="${root || "./"}" aria-label="EV Mandi home">
  ${brandMark(40)}
  <span class="logo-text"><span class="wm"><b>EV</b> Mandi</span><small>${T("logo.sub")}</small></span>
</a>`;

const langSwitch = `<div class="lang" role="group" aria-label="Language">
  <button type="button" data-lang="en" aria-pressed="true">EN</button>
  <button type="button" data-lang="ur" aria-pressed="false" lang="ur">اردو</button>
</div>`;

function nav(root) {
  return `<header class="nav nav-dark" id="top">
  <div class="wrap nav-in">
    ${logo(root)}
    <nav class="nav-links" aria-label="Main">
      <a href="${root}#software">${T("nav.software")}</a>
      <a href="${root}#categories">${T("nav.categories")}</a>
      <a href="${root}#how">${T("nav.how")}</a>
      <a href="${root}#white-label">${T("nav.whitelabel")}</a>
      <a href="${root}#news">${T("nav.news")}</a>
      <a href="${root}blog/">${T("nav.blog")}</a>
    </nav>
    <div class="nav-cta">
      ${langSwitch}
      <a class="btn btn-ghost btn-sm" href="${root}login/">${T("nav.login")}</a>
      <a class="btn btn-primary btn-sm hide-sm" href="${root}#demo">${T("nav.demo")} ${icon("arrow", 16)}</a>
      <button class="nav-toggle" aria-label="Open menu" aria-expanded="false">${icon("menu", 22)}</button>
    </div>
  </div>
</header>`;
}

function footer(root) {
  const siteLinks = `<h4>EVMandi</h4><a href="${root}#software">${T("nav.software")}</a><a href="${root}blog/">${T("nav.blog")}</a><a href="${root}tools/">${T("tools.nav")}</a><a href="${root}#news">${T("nav.news")}</a><a href="${root}#white-label">${T("nav.whitelabel")}</a><a href="${root}login/">${T("nav.login")}</a>`;
  // The site links share the last (short) category column so the footer keeps even rows.
  const cols = categories.map((c, i) => {
    const items = software.filter((s) => s.cat === c.id);
    return `<div><h4>${T("cat." + c.id)}</h4>${items.map((s) => `<a href="${root}${s.slug}/">${esc(s.name.replace(/ Software$/, ""))}</a>`).join("")}${i === categories.length - 1 ? siteLinks : ""}</div>`;
  }).join("");
  return `<footer class="footer">
  <div class="wrap">
    <div class="footer-top">
      <div class="footer-brand">
        ${logo(root)}
        <p class="footer-tag">${T("foot.tag")}</p>
        <p class="muted">${T("foot.sub")}</p>
        <a class="btn btn-primary btn-sm" href="${wa("Hello, I want a demo of EVMandi software.")}" target="_blank" rel="noopener">${whatsappSvg(16)} ${T("foot.chat")}</a>
      </div>
      <div class="footer-cols">${cols}</div>
    </div>
    <div class="footer-bottom">
      <span>© ${year} EVMandi. ${T("foot.made")}</span>
      <span class="pay">${T("foot.pay")}</span>
    </div>
  </div>
</footer>
<a class="wa-float" href="${wa("Hello, I need EV software.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${whatsappSvg(26)}</a>
<script src="${root}assets/i18n.js?v=${VER}" defer></script>
<script src="${root}assets/main.js?v=${VER}" defer></script>
</body>
</html>`;
}

function card(s, root) {
  const top = s.featured && !root; // wide highlight, home page only
  return `<a class="card${top ? " card-top1" : ""}" href="${root}${s.slug}/" data-cat="${s.cat}" data-search="${esc([s.name, s.seoTitle, s.short, s.tag, catById[s.cat].name, s.problem, ...(s.audience || [])].join(" ").toLowerCase())}">
  <div class="card-top">
    <span class="card-ico">${icon(s.icon, 22)}</span>
    <span class="chip">${top ? T("card.top") : esc(s.tag)}</span>
  </div>
  <h3>${esc(s.name)}</h3>
  <p>${esc(s.short)}</p>
  ${top ? `<div class="card-tags">${s.featured.map((f) => `<span>${esc(f)}</span>`).join("")}</div>` : ""}
  <div class="card-foot">
    <span class="card-link">${T("card.view")} ${icon("arrow", 16)}</span>
    ${s.video ? `<span class="card-video">${icon("play", 13)} ${T("video.badge")}</span>` : ""}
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
          <div><small>Installments Due</small><b>42</b><em>this week</em></div>
        </div>
        <div class="chart">${bars.map((h, i) => `<span style="--h:${h}%;--d:${i * 60}ms"></span>`).join("")}</div>
        <div class="rows">
          <div><span class="av">AK</span><b>Ahmed K.</b><em>Model X2 · Cash</em><span class="pill ok">Paid</span></div>
          <div><span class="av">SR</span><b>Sana R.</b><em>Model S1 · 12 months</em><span class="pill warn">Installment</span></div>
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

function pulseStrip() {
  const initials = (n) => n.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const sorted = [...news].sort((x, y) => y.date.localeCompare(x.date));
  const newsItems = sorted.map((n) => `<a href="${esc(n.url)}" target="_blank" rel="noopener"><time datetime="${n.date}">${fmtDate(n.date)}</time>${esc(n.title)}<em>${esc(n.source)}</em></a>`).join("");
  const clientItems = clients.map((c) => {
    const cs = caseStudies.find((x) => x.client === c.name);
    const inner = `<span class="client-mark">${esc(initials(c.name))}</span><span>${esc(c.name)}${c.note ? ` <small>(${esc(c.note)})</small>` : ""}</span>${cs ? `<small class="cs-link">${T("cs.read")} ${icon("arrow", 12)}</small>` : ""}`;
    return cs ? `<a class="chipc" href="case-study/${cs.slug}/">${inner}</a>` : `<span class="chipc">${inner}</span>`;
  }).join("") + `<a class="chipc chipc-next" href="#demo"><span class="client-mark">${icon("sparkles", 16)}</span><span>${T("clients.next")}</span></a>`;
  // Content is doubled so the loop is seamless; the copy is hidden from screen readers.
  const loop = (html) => `<div class="mq-track"><div class="mq-set">${html}</div><div class="mq-set" aria-hidden="true">${html.replace(/<a /g, '<a tabindex="-1" ')}</div></div>`;
  return `<section class="pulse" aria-label="EV news and clients">
  <div class="pulse-row pulse-news">
    <span class="pulse-label"><i class="dot"></i>${T("nav.news")}</span>
    <div class="mq mq-slow">${loop(newsItems)}</div>
  </div>
  <div class="pulse-row pulse-clients">
    <span class="pulse-label light">${T("clients.title")}</span>
    <div class="mq mq-rev">${loop(clientItems)}</div>
  </div>
</section>`;
}

function homePage() {
  const root = "";
  const allTab = `<button class="tab active" data-filter="all" role="tab" aria-selected="true">${icon("grid", 16)} ${T("mk.all")} <span class="n">${software.length}</span></button>`;
  const catTabs = (hidden) => categories.map((c) => `<button class="tab" data-filter="${c.id}" ${hidden ? 'tabindex="-1" aria-hidden="true"' : 'role="tab" aria-selected="false"'}>${icon(c.icon, 16)} ${T("cat." + c.id)} <span class="n">${countIn(c.id)}</span></button>`).join("");
  // Category buttons run like a breaking-news ticker (3 copies for a seamless loop); "All" stays fixed on the left.
  const tabs = `${allTab}<div class="mq tabs-mq"><div class="mq-track"><div class="mq-set">${catTabs(false)}</div><div class="mq-set" aria-hidden="true">${catTabs(true)}</div><div class="mq-set" aria-hidden="true">${catTabs(true)}</div></div></div>`;

  const groups = categories.map((c) => `<div class="group" data-group="${c.id}" id="cat-${c.id}">
      <div class="group-head">
        <span class="group-ico">${icon(c.icon, 22)}</span>
        <div><h3>${T("catl." + c.id)}</h3><p>${T("catb." + c.id)}</p></div>
        <span class="group-n">${countIn(c.id)} ${T("mk.count")}</span>
      </div>
      <div class="grid">${software.filter((s) => s.cat === c.id).map((s) => card(s, root)).join("")}</div>
    </div>`).join("");

  const catTiles = categories.map((c) => `<a class="cat-tile has-photo reveal" href="#${c.id}" data-jump="${c.id}">
      <span class="cat-photo"><img src="assets/img/${c.id}-sm.webp" alt="" loading="lazy" decoding="async" width="560" height="373">
        <span class="mini-dash" aria-hidden="true">
          <span class="md-bar"><i></i><i></i><i></i><em>${esc(c.long)}</em></span>
          <span class="md-kpis">${screens[c.id].kpis.slice(0, 2).map(([k, v]) => `<span><small>${esc(k)}</small><b>${esc(v)}</b></span>`).join("")}</span>
          <span class="md-chart">${[42, 64, 50, 78, 60, 88, 72].map((h) => `<i style="height:${h}%"></i>`).join("")}</span>
        </span>
      </span>
      <span class="cat-ico">${icon(c.icon, 26)}</span>
      <h3>${T("catl." + c.id)}</h3>
      <p>${T("catb." + c.id)}</p>
      <span class="cat-n">${countIn(c.id)} ${T("mk.count")} ${icon("arrow", 14)}</span>
    </a>`).join("") + `<a class="cat-tile cat-custom reveal" href="#white-label">
      <span class="cat-ico">${icon("sparkles", 26)}</span>
      <h3>${T("cats.custom")}</h3>
      <p>${T("cats.customp")}</p>
      <span class="cat-n">${T("cats.talk")} ${icon("arrow", 14)}</span>
    </a>`;

  const steps = [["search", 1], ["play", 2], ["sliders", 3], ["zap", 4]].map(([ic, n]) => `<li class="step reveal">
      <span class="step-dot">${String(n).padStart(2, "0")}</span>
      <div class="step-body">${icon(ic, 24)}<h3>${T("how." + n)}</h3><p>${T("how." + n + "p")}</p></div>
    </li>`).join("");

  const whyIcons = ["wallet", "headset", "cloud", "download", "shield", "grid"];
  const why = whyIcons.map((ic, i) => `<div class="why-i reveal">${icon(ic, 24)}<h3>${T("why." + (i + 1))}</h3><p>${T("why." + (i + 1) + "p")}</p></div>`).join("");

  const newsCards = [...news].sort((x, y) => y.date.localeCompare(x.date)).slice(0, 3).map((n) => `<a class="news-card reveal" href="${esc(n.url)}" target="_blank" rel="noopener">
      <div class="news-meta"><span class="chip">${esc(n.tag)}</span><time datetime="${n.date}">${fmtDate(n.date)}</time></div>
      <h3>${esc(n.title)}</h3>
      <p>${esc(n.text)}</p>
      <span class="news-src"><span>${T("news.read")}</span><span>· ${esc(n.source)}</span>${icon("arrow", 14)}</span>
    </a>`).join("");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "EV Software in Pakistan",
    itemListElement: software.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.seoTitle, url: `${site.url}/${s.slug}/` })),
  };

  return `${head({
    title: "EVMandi - Pakistan's No 1 EV Software Marketplace | eBike, Rickshaw, Car, Solar",
    description: `EV business software for Pakistan: EV manufacturing ERP, eBike showroom, installments, rental, EV car, e-rickshaw, solar CRM/ERP/POS, charging station, fleet, CRM, AI agent and more. ${software.length} solutions in one place. White-label available. Free demo.`,
    path: "/",
    root,
  })}
<body>
<div class="topline"><div class="wrap">${icon("sparkles", 14)} ${T("top.line")} <a href="#white-label">${T("top.cta")} ${icon("arrow", 14)}</a></div></div>
${nav(root)}
<main>
<section class="hero">
  <div class="hero-bg"><div class="glow g1"></div><div class="glow g2"></div><div class="gridlines"></div></div>
  <div class="wrap hero-in">
    <div class="hero-copy">
      <span class="badge">${icon("zap", 14)} ${T("hero.badge")}</span>
      <h1>${T("hero.h1a")}<br><span class="grad">${T("hero.h1b")}</span></h1>
      <h2 class="hero-h2">${T("hero.h2")}</h2>
      <p class="hero-sub">${T("hero.h2sub")}</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="#software">${T("hero.explore")} ${icon("arrow", 18)}</a>
        <a class="btn btn-glass btn-lg" href="#demo">${icon("play", 18)} ${T("hero.demo")}</a>
      </div>
      <ul class="hero-trust">
        <li>${icon("check", 14)} ${T("hero.t1")}</li>
        <li>${icon("check", 14)} ${T("hero.t2")}</li>
        <li>${icon("check", 14)} ${T("hero.t3")}</li>
      </ul>
    </div>
    ${heroVisual()}
  </div>
  <div class="wrap">
    <div class="vehicles">
      <a href="#ebike" data-jump="ebike"><span>${icon("bike", 22)}</span><b>${T("veh.2")}</b><small>${T("veh.2s")}</small></a>
      <a href="#rickshaw" data-jump="rickshaw"><span>${icon("rickshaw", 22)}</span><b>${T("veh.3")}</b><small>${T("veh.3s")}</small></a>
      <a href="#car" data-jump="car"><span>${icon("car", 22)}</span><b>${T("veh.4")}</b><small>${T("veh.4s")}</small></a>
      <a href="#solar" data-jump="solar"><span>${icon("sun", 22)}</span><b>${T("veh.s")}</b><small>${T("veh.ss")}</small></a>
      <a href="#crm" data-jump="crm"><span>${icon("bot", 22)}</span><b>${T("veh.ai")}</b><small>${T("veh.ais")}</small></a>
    </div>
  </div>
</section>

${pulseStrip()}

<section class="section" id="software">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">${T("mk.eyebrow")}</span>
      <h2>${T("mk.h")}</h2>
      <p>${T("mk.p")}</p>
    </div>
    <div class="tabs-meta"><span><b>${categories.length}</b> ${T("mk.cats")} · <b>${software.length}</b> ${T("mk.count")}</span></div>
    <div class="toolbar">
      <div class="tabs" role="tablist" aria-label="Software categories">${tabs}</div>
      <label class="search">${icon("search", 18)}<input type="search" placeholder="${esc(en("mk.search"))}" data-i18n-placeholder="mk.search" aria-label="Search software"></label>
    </div>
    <div class="groups" id="grid">${groups}</div>
    <p class="empty" hidden>${T("mk.empty")} <a href="#white-label">${T("mk.ask")}</a></p>
    <div class="tools-strip" id="tools">
      <div class="tools-head"><div><span class="eyebrow">${T("tools.eyebrow")}</span><h3>${T("tools.h")}</h3></div><a class="btn btn-ghost-dark btn-sm" href="tools/">${T("tools.all")} ${icon("arrow", 16)}</a></div>
      <div class="tools-grid">${tools.map((x) => toolCard(x, root)).join("")}</div>
    </div>
  </div>
</section>

<section class="section section-alt" id="categories">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">${T("cats.eyebrow")}</span>
      <h2>${T("cats.h")}</h2>
      <p>${T("cats.p")}</p>
    </div>
    <div class="cat-grid">${catTiles}</div>
  </div>
</section>

<section class="section" id="how">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">${T("how.eyebrow")}</span>
      <h2>${T("how.h")}</h2>
    </div>
    <ol class="steps">${steps}</ol>
  </div>
</section>

<section class="section section-soft" id="why">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">${T("why.eyebrow")}</span>
      <h2>${T("why.h")}</h2>
    </div>
    <div class="why">${why}</div>
  </div>
</section>

<section class="section section-alt" id="news">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">${T("news.eyebrow")}</span>
      <h2>${T("news.h")}</h2>
      <p>${T("news.p")}</p>
    </div>
    <div class="news-grid">${newsCards}</div>
    <div class="blog-home">
      <div class="blog-home-head"><h3>${T("blog.home")}</h3><a class="btn btn-ghost-dark btn-sm" href="blog/">${T("blog.all")} ${icon("arrow", 16)}</a></div>
      <div class="post-grid">${posts.slice(0, 3).map((p) => postCard(p, "")).join("")}</div>
    </div>
  </div>
</section>

<section class="section" id="white-label">
  <div class="wrap">
    <div class="cta-band wl reveal" id="demo">
      <div class="cta-copy">
        <span class="eyebrow light">${T("wl.eyebrow")}</span>
        <h2>${T("wl.h")}</h2>
        <p>${T("wl.p")}</p>
        <ul class="wl-list">
          ${[1, 2, 3, 4, 5].map((i) => `<li>${icon("check", 16)} ${T("wl." + i)}</li>`).join("")}
        </ul>
        <div class="hero-actions">
          <a class="btn btn-white btn-lg" href="${wa("Hello, I want my own white-label software from EVMandi.")}" target="_blank" rel="noopener">${whatsappSvg(18)} ${T("wl.cta")}</a>
          <a class="btn btn-glass btn-lg" href="mailto:${site.email}">${T("wl.email")}</a>
        </div>
      </div>
      <div class="wl-visual" aria-hidden="true">
        <div class="wl-card wl-from">
          <div class="wl-top"><span class="wl-logo evm">${icon("zap", 14)}</span><b>EVMandi</b></div>
          <div class="wl-lines"><i></i><i></i><i></i></div>
          <small>${T("wl.before")}</small>
        </div>
        <span class="wl-arrow">${icon("arrow", 22)}</span>
        <div class="wl-card wl-to">
          <div class="wl-top"><span class="wl-logo yb">YB</span><b>Your Brand</b></div>
          <div class="wl-lines"><i></i><i></i><i></i></div>
          <small>${T("wl.after")}</small>
          <em>app.yourbrand.com</em>
        </div>
      </div>
    </div>
  </div>
</section>
</main>
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
${footer(root)}`;
}

function demoShot(s) {
  const src = `../assets/img/demo-${s.demo}`;
  return `<a class="demo-shot reveal" href="../demo/${s.demo}/" target="_blank" rel="noopener" aria-label="Open the ${esc(s.name)} live demo">
    <img class="demo-desk" src="${src}.webp" alt="${esc(s.name)} dashboard with sample data" loading="lazy" decoding="async" width="1440" height="900">
    <img class="demo-phone" src="${src}-phone.webp" alt="${esc(s.name)} on a phone" loading="lazy" decoding="async" width="390" height="800">
  </a>`;
}

function demoBand(s) {
  return `<div class="demo-band reveal">
    <div><h3>${T("demo.h")}</h3><p>${T({ "solar-erp": "demo.erp", "solar-installment": "demo.inst", "solar-amc": "demo.amc", "ebike-dms": "demo.dms", "pave-scheme": "demo.pave", "ev-crm": "demo.evcrm", "ai-agent": "demo.agent", "ev-car-showroom": "demo.evcar", "ev-car-rental": "demo.evrent", "ev-car-leasing": "demo.evlease", "ev-expo": "demo.evexpo", "ebike-installment": "demo.inst" }[s.demo] || "demo.p")}</p></div>
    <a class="btn btn-primary btn-lg" href="../demo/${s.demo}/" target="_blank" rel="noopener">${T("demo.btn")} ${icon("arrow", 18)}</a>
  </div>`;
}

function screenshot(s) {
  const d = screens[s.cat];
  const pill = (v) => {
    const k = /paid|done|approved|installed|booked/i.test(v) ? "ok" : /overdue/i.test(v) ? "bad" : /due|survey|charging|quoted/i.test(v) ? "warn" : "idle";
    return `<span class="pill ${k}">${esc(v)}</span>`;
  };
  const nav = ["Dashboard", ...s.features.slice(0, 4).map((f) => f.split(/[:,(]| with | and /)[0].trim().slice(0, 26)), "Reports", "Settings"];
  return `<div class="shot reveal" aria-label="${esc(s.name)} dashboard preview">
    <div class="shot-bar"><span></span><span></span><span></span><em>app.evmandi.com/${esc(s.slug.split("-").slice(0, 2).join("-"))}</em></div>
    <div class="shot-body">
      <aside class="shot-side">
        <div class="shot-brand"><span class="logo-mark sm">${icon(s.icon, 14)}</span><b>${esc(s.name.replace(/ Software$/, ""))}</b></div>
        ${nav.map((n, i) => `<div class="shot-nav${i === 0 ? " on" : ""}">${esc(n)}</div>`).join("")}
      </aside>
      <div class="shot-main">
        <div class="shot-head"><div><small>Welcome back</small><b>Overview</b></div><span class="shot-btn">+ New</span></div>
        <div class="shot-kpis">${d.kpis.map(([k, v], i) => `<div><small>${esc(k)}</small><b>${esc(v)}</b><i style="--w:${55 + i * 15}%"></i></div>`).join("")}</div>
        <div class="shot-grid">
          <div class="shot-table">
            <div class="tr th">${d.cols.map((c) => `<span>${esc(c)}</span>`).join("")}</div>
            ${d.rows.map((r) => `<div class="tr">${r.map((c, i) => `<span>${i === r.length - 1 ? pill(c) : esc(c)}</span>`).join("")}</div>`).join("")}
          </div>
          <div class="shot-chart"><small>This month</small><div class="chart">${[42, 58, 50, 70, 64, 82, 76, 94].map((h, i) => `<span style="--h:${h}%;--d:${i * 60}ms"></span>`).join("")}</div></div>
        </div>
      </div>
    </div>
  </div>`;
}

function videoBlock(s, demoMsg) {
  if (s.video) {
    const v = s.video;
    const src = `../assets/video/${v.file}`;
    const time = `${Math.floor(v.sec / 60)}:${String(v.sec % 60).padStart(2, "0")}`;
    return `<div class="video ${v.h > v.w ? "is-tall" : "is-wide"} reveal" id="video">
      <div class="video-frame" style="aspect-ratio:${v.w} / ${v.h}">
        <button class="video-facade" type="button" data-src="${src}.mp4" aria-label="Play ${esc(s.name)} demo video">
          <img src="${src}.webp" alt="" loading="lazy" decoding="async" width="${v.w}" height="${v.h}">
          <span class="video-play">${icon("play", 30)}</span>
          <span class="video-time">${time}</span>
        </button>
      </div>
      <div class="video-info">
        <h3>${T("video.h")}</h3>
        <p class="video-in">${T("video.in")}</p>
        <ul>${v.points.map((p) => `<li>${icon("check", 16)} <span>${esc(p)}</span></li>`).join("")}</ul>
        <a class="btn btn-primary" href="${wa(demoMsg)}" target="_blank" rel="noopener">${whatsappSvg(16)} ${T("sw.demo")}</a>
        <small>${T("video.note")}</small>
      </div>
    </div>`;
  }
  return `<div class="video-soon reveal">
    <span class="video-ico">${icon("play", 26)}</span>
    <div><h3>${T("video.soon")}</h3><p>${T("video.soonp")}</p></div>
    <a class="btn btn-primary" href="${wa(demoMsg.replace("a demo of", "a video demo of"))}" target="_blank" rel="noopener">${whatsappSvg(16)} ${T("video.req")}</a>
  </div>`;
}

// Inline [label](url) links; everything else escaped.
function inline(t) {
  let out = "", last = 0;
  for (const m of t.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    out += esc(t.slice(last, m.index));
    const ext = /^https?:/.test(m[2]);
    out += `<a href="${esc(m[2])}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(m[1])}</a>`;
    last = m.index + m[0].length;
  }
  return out + esc(t.slice(last));
}
function postCard(p, root) {
  return `<a class="post-card" href="${root}blog/${p.slug}/">
  <span class="post-img"><img src="${root}assets/img/${p.cat}-sm.webp" alt="" loading="lazy" decoding="async" width="560" height="373"><span class="chip">${esc(p.tag)}</span></span>
  <span class="post-meta"><time datetime="${p.date}">${fmtDate(p.date)}</time> · ${p.read} ${T("blog.min")}</span>
  <h3>${esc(p.title)}</h3>
  <p>${esc(p.description)}</p>
  <span class="card-link">${T("blog.read")} ${icon("arrow", 16)}</span>
</a>`;
}
function blogIndexPage() {
  const root = "../";
  return `${head({ title: "EV Industry Blog Pakistan | EVMandi", description: "Guides and news on Pakistan's EV industry: PAVE scheme, EV business ideas, eBike and e-rickshaw business, solar and charging.", path: "/blog/", root })}
<body>
${nav(root)}
<main>
<section class="hero hero-sm">
  <div class="hero-bg"><div class="glow g1"></div><div class="glow g2"></div><div class="gridlines"></div></div>
  <div class="wrap"><div class="hero-copy cs-hero">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${root}">${T("crumb.home")}</a><span>/</span><b>${T("nav.blog")}</b></nav>
    <span class="badge">${icon("sparkles", 14)} ${T("blog.eyebrow")}</span>
    <h1>${T("blog.h")}</h1>
    <p class="lead">${T("blog.p")}</p>
  </div></div>
</section>
<section class="section">
  <div class="wrap"><div class="post-grid">${posts.map((p) => postCard(p, root)).join("")}</div></div>
</section>
</main>
${footer(root)}`;
}
function blogPostPage(p) {
  const root = "../../";
  const url = `${site.url}/blog/${p.slug}/`;
  const body = p.body.map(([k, v]) => {
    if (k === "h2") return `<h2>${esc(v)}</h2>`;
    if (k === "ul") return `<ul>${v.map((li) => `<li>${inline(li)}</li>`).join("")}</ul>`;
    if (k === "tip") return `<p class="tip">${icon("sparkles", 16)} <span>${inline(v)}</span></p>`;
    return `<p>${inline(v)}</p>`;
  }).join("\n");
  const tools = p.related.map((sl) => software.find((x) => x.slug === sl)).filter(Boolean);
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  const ld = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description,
    datePublished: p.date, dateModified: p.date, mainEntityOfPage: url, image: `${site.url}/assets/img/${p.cat}.webp`,
    author: { "@type": "Organization", name: "EVMandi" }, publisher: { "@type": "Organization", name: "EVMandi", logo: { "@type": "ImageObject", url: `${site.url}/assets/favicon.svg` } },
  };
  return `${head({ title: `${p.title} | EVMandi Blog`, description: p.description, path: `/blog/${p.slug}/`, root })}
<body>
${nav(root)}
<main>
<section class="hero hero-sm post-hero">
  <div class="hero-bg"><img class="post-hero-img" src="${root}assets/img/${p.cat}.webp" alt=""><div class="glow g1"></div><div class="gridlines"></div></div>
  <div class="wrap"><div class="hero-copy cs-hero">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${root}">${T("crumb.home")}</a><span>/</span><a href="${root}blog/">${T("nav.blog")}</a><span>/</span><b>${esc(p.tag)}</b></nav>
    <span class="badge">${esc(p.tag)} · ${p.read} ${T("blog.min")}</span>
    <h1>${esc(p.title)}</h1>
    <p class="lead">${esc(p.description)}</p>
    <p class="post-by">EVMandi · <time datetime="${p.date}">${fmtDate(p.date)}</time></p>
  </div></div>
</section>
<section class="section">
  <div class="wrap post-layout">
    <article class="prose">${body}</article>
    <aside class="post-side">
      <h3>${T("blog.tools")}</h3>
      ${tools.map((s) => card(s, root)).join("")}
    </aside>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <div class="cta-band">
      <div class="cta-copy">
        <span class="eyebrow light">${T("sw.ctaeyebrow")}</span>
        <h2>${T("blog.cta")}</h2>
        <p>${T("blog.ctap")}</p>
        <div class="hero-actions">
          <a class="btn btn-white btn-lg" href="${wa("Hello, I read \"" + p.title + "\" on your blog and want a demo.\n" + url)}" target="_blank" rel="noopener">${whatsappSvg(18)} ${T("sw.demo")}</a>
          <a class="btn btn-glass btn-lg" href="${root}#software">${T("sw.browse")}</a>
        </div>
      </div>
    </div>
    <div class="sec-head" style="margin-top:64px"><span class="eyebrow">${T("blog.more")}</span></div>
    <div class="post-grid">${more.map((x) => postCard(x, root)).join("")}</div>
  </div>
</section>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</main>
${footer(root)}`;
}

function caseStudyPage(cs) {
  const root = "../../";
  const sw = software.find((x) => x.slug === cs.software);
  return `${head({ title: `${cs.client} Case Study | EVMandi`, description: cs.summary, path: `/case-study/${cs.slug}/`, root, noindex: cs.draft })}
<body>
${nav(root)}
<main>
<section class="hero hero-sm">
  <div class="hero-bg"><div class="glow g1"></div><div class="glow g2"></div><div class="gridlines"></div></div>
  <div class="wrap">
    <div class="hero-copy cs-hero">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${root || "./"}">${T("crumb.home")}</a><span>/</span><b>${T("cs.eyebrow")}</b></nav>
      <span class="badge">${icon("sparkles", 14)} ${T("cs.eyebrow")}</span>
      <h1>${esc(cs.client)}</h1>
      <p class="lead">${esc(cs.summary)}</p>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap two-col">
    <div class="cs-body">
      <span class="eyebrow">${T("cs.challenge")}</span>
      <p class="big">${esc(cs.challenge)}</p>
      <span class="eyebrow">${T("cs.solution")}</span>
      <p class="big">${esc(cs.solution)}</p>
      <blockquote class="cs-quote"><p>${esc(cs.quote)}</p><cite>${esc(cs.quoteBy)}</cite></blockquote>
    </div>
    <div class="who">
      <h3>${T("cs.results")}</h3>
      <div class="cs-results">${cs.results.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div>
      ${sw ? `<h3 class="cs-used">${T("cs.used")}</h3>${card(sw, root)}` : ""}
    </div>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <div class="cta-band">
      <div class="cta-copy">
        <span class="eyebrow light">${T("cs.eyebrow")}</span>
        <h2>${T("cs.cta")}</h2>
        <div class="hero-actions">
          <a class="btn btn-white btn-lg" href="${wa("Hello, I read the " + cs.client + " case study and want a demo.")}" target="_blank" rel="noopener">${whatsappSvg(18)} ${T("sw.demo")}</a>
          <a class="btn btn-glass btn-lg" href="${root}#software">${T("sw.browse")}</a>
        </div>
      </div>
    </div>
  </div>
</section>
</main>
${footer(root)}`;
}

function softwarePage(s) {
  const root = "../";
  const c = catById[s.cat];
  const related = software.filter((x) => x.cat === s.cat && x.slug !== s.slug).concat(software.filter((x) => x.cat !== s.cat)).slice(0, 3);
  const demoMsg = `Hello, I want a demo of ${s.name}.\n${site.url}/${s.slug}/`;
  const faqs = [
    ...(s.faqs || []),
    [`How much does ${s.name} cost?`, "Pricing depends on the number of users, branches and features you need. Plans are in PKR, as a monthly subscription or a one-time licence. Book a free demo and we will share an exact quote."],
    ["Can I see it before I buy?", `Yes. We give a free live demo of ${s.name} using your own products, prices and workflow, on WhatsApp video or in person.`],
    ["Does it work on mobile phones?", "Yes. It runs in the cloud, so you and your staff can use it on any phone, tablet or laptop with internet."],
    ["Can I get it with my own company name and logo?", "Yes. With our white-label option the software carries your brand, your web address and your own app name."],
    ["Is my data safe, and can I download it?", "Your data is kept secure with role-based access for owners, managers and staff, and you can download your records at any time."],
    ["Do you give training and support in Urdu?", "Yes. Setup and staff training are included, and our support team helps you on WhatsApp and phone in Urdu and English."],
  ];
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
  const videoLd = s.video && {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${s.name} demo`,
    description: `${s.name} demo: ${s.video.points.join(", ")}.`,
    thumbnailUrl: `${site.url}/assets/video/${s.video.file}.webp`,
    contentUrl: `${site.url}/assets/video/${s.video.file}.mp4`,
    uploadDate: s.video.date,
    duration: `PT${Math.floor(s.video.sec / 60)}M${s.video.sec % 60}S`,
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
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${root || "./"}">${T("crumb.home")}</a><span>/</span><a href="${root}#${c.id}">${T("catl." + c.id)}</a><span>/</span><b>${esc(s.name)}</b></nav>
      <span class="badge">${icon(s.icon, 14)} ${T("cat." + c.id)} · ${esc(s.tag)}</span>
      <h1>${esc(s.seoTitle)}</h1>
      <p class="lead">${esc(s.short)}</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="${wa(demoMsg)}" target="_blank" rel="noopener">${whatsappSvg(18)} ${T("sw.demo")}</a>
        ${s.demo
          ? `<a class="btn btn-glass btn-lg" href="${root}demo/${s.demo}/" target="_blank" rel="noopener">${T("demo.btn")} ${icon("arrow", 18)}</a>`
          : `<a class="btn btn-glass btn-lg" href="#features">${T("sw.see")} ${icon("arrow", 18)}</a>`}
      </div>
      <ul class="hero-trust">
        <li>${icon("check", 14)} ${T("sw.t1")}</li>
        <li>${icon("check", 14)} ${T("sw.t2")}</li>
        <li>${icon("check", 14)} ${T("sw.t3")}</li>
      </ul>
    </div>
    <div class="hero-visual small" aria-hidden="true">
      <div class="dash">
        <div class="dash-bar"><span></span><span></span><span></span><em>evmandi.com / ${esc(s.slug.split("-").slice(0, 3).join("-"))}</em></div>
        <div class="dash-body">
          <aside class="dash-side"><i class="on">${icon(s.icon, 16)}</i><i>${icon("grid", 16)}</i><i>${icon("users", 16)}</i><i>${icon("wallet", 16)}</i></aside>
          <div class="dash-main">
            <div class="dash-head"><b>${esc(s.name)}</b><span class="live"><i></i> Live</span></div>
            <div class="checks">${s.features.slice(0, 4).map((f) => `<div>${icon("check", 14)}<span>${esc(f)}</span></div>`).join("")}</div>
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
      <span class="eyebrow">${T("sw.problem")}</span>
      <h2>${T("sw.why")}</h2>
      <p class="big">${esc(s.problem)}</p>
      ${toolMentions(s)}
    </div>
    <div class="who reveal">
      <h3>${T("sw.who")}</h3>
      <ul>${s.audience.map((a) => `<li>${icon("check", 16)} ${esc(a)}</li>`).join("")}</ul>
      <a class="btn btn-primary" href="${wa(demoMsg)}" target="_blank" rel="noopener">${whatsappSvg(16)} ${T("sw.ask")}</a>
    </div>
  </div>
</section>

${s.story ? `<section class="section section-alt" id="story">
  <div class="wrap story">
    <div class="story-head"><span class="eyebrow">${T("story.eyebrow")}</span><h2>${esc(s.story.title)}</h2></div>
    <div class="story-body">${s.story.parts.map((x) => `<p>${esc(x)}</p>`).join("")}<p class="story-end">${esc(s.story.end)}</p>
      <a class="btn btn-primary" href="${wa(demoMsg)}" target="_blank" rel="noopener">${whatsappSvg(16)} ${T("sw.demo")}</a>
      <small>${esc(s.story.note)}</small>
    </div>
  </div>
</section>

` : ""}<section class="section" id="screens">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">${T("shot.eyebrow")}</span>
      <h2>${T("shot.h")}</h2>
      <p>${T("shot.p")}</p>
    </div>
    <div class="shot-stage">
      <img class="shot-photo" style="object-position:${photos[s.cat].pos}" src="${root}assets/img/${s.cat}.webp" alt="${esc(photos[s.cat].alt)}" loading="lazy" decoding="async" width="1200" height="800">
      ${s.demo ? demoShot(s) : screenshot(s)}
    </div>
    ${s.demo ? demoBand(s) : ""}
    ${videoBlock(s, demoMsg)}
  </div>
</section>

<section class="section section-alt" id="features">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">${T("sw.features")}</span>
      <h2>${T("sw.featuresh")}</h2>
    </div>
    <div class="feat-grid">${s.features.map((f, i) => `<div class="feat reveal"><span class="feat-n">${String(i + 1).padStart(2, "0")}</span>${icon("check", 18)}${s.modules ? `<h3>${esc(f)}</h3><p class="feat-d">${esc(s.modules[i])}</p>` : `<p>${esc(f)}</p>`}</div>`).join("")}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="cta-band reveal">
      <div class="cta-copy">
        <span class="eyebrow light">${T("sw.ctaeyebrow")}</span>
        <h2>${esc(s.name)}</h2>
        <p>${T("sw.ctap")}</p>
        <div class="hero-actions">
          <a class="btn btn-white btn-lg" href="${wa(demoMsg)}" target="_blank" rel="noopener">${whatsappSvg(18)} ${T("sw.demo")}</a>
          <a class="btn btn-glass btn-lg" href="${root}#software">${T("sw.browse")}</a>
        </div>
      </div>
      <ul class="cta-list">
        ${[1, 2, 3, 4].map((i) => `<li>${icon("check", 16)} ${T("sw.c" + i)}</li>`).join("")}
      </ul>
    </div>
  </div>
</section>

<section class="section" id="faq">
  <div class="wrap faq-wrap">
    <div class="sec-head"><span class="eyebrow">${T("faq.eyebrow")}</span><h2>${T("faq.h")}</h2></div>
    <div class="faq">${faqs.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}<span class="faq-x"></span></summary><p>${esc(a)}</p></details>`).join("")}</div>
  </div>
</section>

<div class="sticky-cta" aria-label="Book a demo">
  <span>${T("sticky.q")}</span>
  <a class="btn btn-primary btn-sm" href="${wa(demoMsg)}" target="_blank" rel="noopener">${whatsappSvg(16)} ${T("sw.demo")}</a>
</div>

<section class="section section-alt">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">${T("sw.related")}</span><h2>${T("sw.relatedh")}</h2></div>
    <div class="grid grid-3">${related.map((r) => card(r, root)).join("")}</div>
  </div>
</section>
</main>
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
<script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>${videoLd ? `
<script type="application/ld+json">${JSON.stringify(videoLd)}</script>` : ""}
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) })}</script>
${footer(root)}`;
}

// Free tools and blog guides that fit this software, linked from its description.
function toolMentions(s) {
  const links = (toolLinks[s.slug] || []).map(([kind, text]) => {
    const t = tools.find((x) => x.kind === kind);
    const [a, b] = text.split("{tool}");
    return `<p>${icon(t.icon, 20)}<span>${esc(a)}<a href="../tools/${t.slug}/">${esc(t.name[0])}</a>${esc(b)}</span></p>`;
  });
  const guides = posts.filter((p) => p.related.includes(s.slug)).slice(0, 2);
  if (guides.length) links.push(`<p>${icon("clipboard", 20)}<span>${T("tools.guides")}: ${guides.map((p) => `<a href="../blog/${p.slug}/">${esc(p.title)}</a>`).join(" · ")}</span></p>`);
  return links.length ? `<div class="mentions">${links.join("")}</div>` : "";
}
function toolCard(t, root) {
  return `<a class="tool-card" href="${root}tools/${t.slug}/">
  <span class="card-ico">${icon(t.icon, 22)}</span>
  <div><h4>${T(`tool.${t.kind}.name`)}</h4><p>${T(`tool.${t.kind}.short`)}</p><span class="card-link">${T("tools.open")} ${icon("arrow", 16)}</span></div>
</a>`;
}
function toolHero(root, crumbs, h1, lead) {
  return `<section class="hero hero-sm tool-hero">
  <div class="hero-bg"><div class="glow g1"></div><div class="glow g2"></div><div class="gridlines"></div></div>
  <div class="wrap"><div class="hero-copy cs-hero">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${root}">${T("crumb.home")}</a><span>/</span>${crumbs}</nav>
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>
  </div></div>
</section>`;
}
function toolsIndexPage() {
  const root = "../";
  const ld = { "@context": "https://schema.org", "@type": "ItemList", name: "Free EV Tools", itemListElement: tools.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name[0], url: `${site.url}/tools/${t.slug}/` })) };
  return `${head({ title: "Free EV Calculators Pakistan - Charging, Installment, Solar | EVMandi", description: "Free EV tools for Pakistan: eBike charging cost vs petrol, eBike installment (EMI) plan, and solar + EV load calculator. No sign-up.", path: "/tools/", root })}
<body>
${nav(root)}
<main>
${toolHero(root, `<b>${T("tools.nav")}</b>`, T("tools.nav"), T("tools.p"))}
<section class="section"><div class="wrap"><div class="tools-grid">${tools.map((x) => toolCard(x, root)).join("")}</div></div></section>
</main>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${footer(root)}`;
}
function toolPage(t) {
  const root = "../../";
  const k = `tool.${t.kind}`;
  const url = `${site.url}/tools/${t.slug}/`;
  const field = (f) => `<label class="tf"><span>${T(`${k}.f.${f.id}`)}</span><span class="tf-in"><input type="number" inputmode="decimal" name="${f.id}" value="${f.value}" min="0" step="any"${f.max ? ` max="${f.max}"` : ""}${f.zero ? " data-zero" : ""}><em>${esc(f.unit)}</em></span></label>`;
  // <option> text cannot hold a <span>, so main.js switches it through data-i18n on the option itself.
  const sel = t.select ? `<label class="tf tf-wide"><span>${T(`${k}.f.${t.select.id}`)}</span><select name="${t.select.id}">${t.select.options.map(([v, l]) => `<option value="${v}" data-i18n="${k}.v.${v}">${esc(l[0])}</option>`).join("")}</select></label>` : "";
  const ld = [
    { "@context": "https://schema.org", "@type": "WebApplication", name: t.name[0], url, applicationCategory: "FinanceApplication", operatingSystem: "Any", description: t.short[0], isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" }, publisher: { "@type": "Organization", name: "EVMandi", url: `${site.url}/` } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["EVMandi", `${site.url}/`], ["Free EV Tools", `${site.url}/tools/`], [t.name[0], url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: t.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  return `${head({ title: `${t.title} | EVMandi`, description: `${t.short[0]} Free ${t.name[0]} by EVMandi, in PKR. No sign-up.`, path: `/tools/${t.slug}/`, root })}
<body>
${nav(root)}
<main>
${toolHero(root, `<a href="${root}tools/">${T("tools.nav")}</a><span>/</span><b>${T(`${k}.name`)}</b>`, T(`${k}.name`), T(`${k}.short`))}
<section class="section tool-sec">
  <div class="wrap">
    <div class="tool" data-tool="${t.kind}" data-name="${esc(t.name[0])}">
      <div class="tool-form"><h2>${T("tools.input")}</h2><div class="tf-grid">${t.fields.map(field).join("")}${sel}</div></div>
      <div class="tool-res" aria-live="polite">
        <div class="tool-main" data-line>${T(`${k}.main`)}<b dir="ltr" data-out="main">–</b></div>
        <div class="tool-rows">${t.out.map(([id]) => `<div data-line>${T(`${k}.o.${id}`)}<b dir="ltr" data-out="${id}">–</b></div>`).join("")}</div>
        <a class="btn btn-primary tool-share" href="https://wa.me/" target="_blank" rel="noopener">${whatsappSvg(16)} ${T("tools.share")}</a>
      </div>
      ${t.table ? `<div class="tool-table"><table><thead><tr>${t.table.map((_, i) => `<th>${T(`${k}.t.${i}`)}</th>`).join("")}</tr></thead><tbody></tbody></table></div>` : ""}
    </div>
    <div class="tool-how"><h2>${T("tools.how")}</h2><ul>${t.how.map((x) => `<li>${icon("check", 16)} <span>${esc(x)}</span></li>`).join("")}</ul><p class="muted">${esc(t.note)}</p></div>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <div class="sec-head"><h2>${T("tools.soft")}</h2></div>
    <div class="grid grid-3">${t.related.map((sl) => card(software.find((s) => s.slug === sl), root)).join("")}</div>
  </div>
</section>
<section class="section" id="faq">
  <div class="wrap faq-wrap">
    <div class="sec-head"><span class="eyebrow">${T("faq.eyebrow")}</span><h2>${T("faq.h")}</h2></div>
    <div class="faq">${t.faqs.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}<span class="faq-x"></span></summary><p>${esc(a)}</p></details>`).join("")}</div>
  </div>
</section>
</main>
${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join("\n")}
<script src="${root}assets/tools.js?v=${VER}" defer></script>
${footer(root)}`;
}

function loginPage() {
  const root = "../";
  return `${head({ title: "Login | EVMandi", description: "Log in to your EVMandi business dashboard.", path: "/login/", root, noindex: true })}
<body class="login-body">
<main class="login">
  <aside class="login-side">
    <div class="hero-bg"><div class="glow g1"></div><div class="gridlines"></div></div>
    <div class="login-side-in">
      ${logo(root)}
      <div>
        <h2>${T("login.side")}</h2>
        <ul class="hero-trust">
          <li>${icon("check", 14)} ${T("hero.t1")}</li>
          <li>${icon("check", 14)} ${T("sw.c3")}</li>
          <li>${icon("check", 14)} ${T("why.5")}</li>
        </ul>
      </div>
      <small class="muted">© ${year} EVMandi</small>
    </div>
  </aside>
  <section class="login-main">
    <div class="login-top">${langSwitch}<a class="btn btn-ghost-dark btn-sm" href="${root || "./"}">${T("crumb.home")}</a></div>
    <form class="login-form" novalidate>
      <h1>${T("login.title")}</h1>
      <p class="muted">${T("login.sub")}</p>
      <div class="seg" role="tablist">
        <button type="button" class="on" role="tab" aria-selected="true">${T("login.business")}</button>
        <button type="button" role="tab" aria-selected="false">${T("login.admin")}</button>
      </div>
      <label>${T("login.email")}<input type="text" name="user" autocomplete="username" required></label>
      <label>${T("login.password")}<input type="password" name="password" autocomplete="current-password" required></label>
      <div class="login-row"><a href="${wa("Hello, I forgot my EVMandi password.")}" target="_blank" rel="noopener">${T("login.forgot")}</a></div>
      <button class="btn btn-primary btn-lg login-btn" type="submit">${T("login.btn")} ${icon("arrow", 18)}</button>
      <p class="login-note" hidden>${icon("headset", 16)} <span>${T("login.soon")}</span></p>
      <p class="login-new">${T("login.new")} <a href="${root}#demo">${T("login.demo")}</a></p>
    </form>
  </section>
</main>
<script src="${root}assets/i18n.js?v=${VER}" defer></script>
<script src="${root}assets/main.js?v=${VER}" defer></script>
</body>
</html>`;
}

function notFoundPage() {
  const root = "/";
  return `${head({ title: "Page not found | EVMandi", description: "Page not found.", path: "/404.html", root, noindex: true })}
<body>
${nav(root)}
<main>
<section class="hero nf">
  <div class="hero-bg"><div class="glow g1"></div><div class="glow g2"></div><div class="gridlines"></div></div>
  <div class="wrap nf-in">
    <span class="nf-code">404</span>
    <h1>${T("nf.h")}</h1>
    <p class="lead">${T("nf.p")}</p>
    <div class="hero-actions"><a class="btn btn-primary btn-lg" href="${root || "./"}">${T("nf.home")} ${icon("arrow", 18)}</a><a class="btn btn-glass btn-lg" href="${root}#software">${T("sw.browse")}</a></div>
  </div>
</section>
</main>
${footer(root)}`;
}

// ---- write output ----
mkdirSync(OUT, { recursive: true });
for (const d of readdirSync(OUT, { withFileTypes: true })) {
  if (d.isDirectory() && d.name !== "assets") rmSync(join(OUT, d.name), { recursive: true, force: true });
}
writeFileSync(join(OUT, "index.html"), homePage());
writeFileSync(join(OUT, "404.html"), notFoundPage());
for (const s of software) {
  if (!catById[s.cat]) throw new Error(`Unknown category ${s.cat} on ${s.slug}`);
  mkdirSync(join(OUT, s.slug), { recursive: true });
  writeFileSync(join(OUT, s.slug, "index.html"), softwarePage(s));
}
for (const cs of caseStudies) {
  mkdirSync(join(OUT, "case-study", cs.slug), { recursive: true });
  writeFileSync(join(OUT, "case-study", cs.slug, "index.html"), caseStudyPage(cs));
}
mkdirSync(join(OUT, "blog"), { recursive: true });
writeFileSync(join(OUT, "blog", "index.html"), blogIndexPage());
for (const p of posts) {
  mkdirSync(join(OUT, "blog", p.slug), { recursive: true });
  writeFileSync(join(OUT, "blog", p.slug, "index.html"), blogPostPage(p));
}
mkdirSync(join(OUT, "tools"), { recursive: true });
writeFileSync(join(OUT, "tools", "index.html"), toolsIndexPage());
for (const t of tools) {
  mkdirSync(join(OUT, "tools", t.slug), { recursive: true });
  writeFileSync(join(OUT, "tools", t.slug, "index.html"), toolPage(t));
}
mkdirSync(join(OUT, "login"), { recursive: true });
writeFileSync(join(OUT, "login", "index.html"), loginPage());
const ur = Object.fromEntries(Object.entries(strings).map(([k, v]) => [k, v[1]]));
writeFileSync(join(OUT, "assets", "i18n.js"), `// Generated by build.mjs from src/i18n.mjs. Do not edit by hand.\nwindow.EVM_UR = ${JSON.stringify(ur)};\n`);
const urls = ["/", ...software.map((s) => `/${s.slug}/`), "/tools/", ...tools.map((t) => `/tools/${t.slug}/`), "/blog/", ...posts.map((p) => `/blog/${p.slug}/`), ...caseStudies.filter((c) => !c.draft).map((c) => `/case-study/${c.slug}/`)];
writeFileSync(join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${site.url}${u}</loc></url>`).join("\n")}
</urlset>
`);
// Clickable software demos: demos/<name>/index.html -> /demo/<name>/
for (const s of software.filter((x) => x.demo)) {
  const dir = join(OUT, "demo", s.demo);
  mkdirSync(dir, { recursive: true });
  copyFileSync(join("demos", s.demo, "index.html"), join(dir, "index.html"));
}
writeFileSync(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /login/\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`Built home, login and ${software.length} software pages into ${OUT}/`);
