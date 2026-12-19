(() => {
  const html = document.documentElement;
  html.classList.add("js");

  // ---------- Language (English / Urdu) ----------
  const UR = window.EVM_UR || {};
  const i18nEls = [...document.querySelectorAll("[data-i18n]")];
  i18nEls.forEach((el) => (el.dataset.en = el.textContent));
  const phEls = [...document.querySelectorAll("[data-i18n-placeholder]")];
  phEls.forEach((el) => (el.dataset.en = el.placeholder));

  function setLang(lang) {
    const ur = lang === "ur";
    html.lang = ur ? "ur" : "en";
    html.dir = ur ? "rtl" : "ltr";
    i18nEls.forEach((el) => (el.textContent = ur && UR[el.dataset.i18n] ? UR[el.dataset.i18n] : el.dataset.en));
    phEls.forEach((el) => (el.placeholder = ur && UR[el.dataset.i18nPlaceholder] ? UR[el.dataset.i18nPlaceholder] : el.dataset.en));
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    try { localStorage.setItem("evm-lang", lang); } catch (e) {}
  }
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
  let saved = "en";
  try { saved = localStorage.getItem("evm-lang") || "en"; } catch (e) {}
  setLang(saved);

  // ---------- Nav ----------
  const nav = document.querySelector(".nav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const toggle = nav.querySelector(".nav-toggle");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
  }

  // ---------- Reveal on scroll ----------
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -40px 0px" })
    : null;
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  // ---------- Card hover spotlight ----------
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // ---------- Demo video: load YouTube only after a click ----------
  document.querySelectorAll(".video-facade").forEach((btn) => btn.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(btn.dataset.yt)}?autoplay=1&rel=0`;
    f.title = btn.getAttribute("aria-label") || "Demo video";
    f.allow = "autoplay; encrypted-media; picture-in-picture";
    f.allowFullscreen = true;
    btn.replaceWith(f);
  }));

  // ---------- Login (portal not live yet) ----------
  const form = document.querySelector(".login-form");
  if (form) {
    form.querySelectorAll(".seg button").forEach((b) => b.addEventListener("click", () => {
      form.querySelectorAll(".seg button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", String(x === b)); });
    }));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.querySelector(".login-note").hidden = false;
    });
  }

  // ---------- Marketplace: category tabs + search ----------
  const groupsEl = document.getElementById("grid");
  if (!groupsEl) return;
  const groups = [...groupsEl.querySelectorAll(".group")];
  const tabs = [...document.querySelectorAll(".tab")];
  const input = document.querySelector(".search input");
  const empty = document.querySelector(".empty");
  const ids = new Set(tabs.map((t) => t.dataset.filter));
  let current = "all";

  function apply() {
    const q = (input.value || "").trim().toLowerCase();
    let total = 0;
    groups.forEach((g) => {
      const inCat = current === "all" || g.dataset.group === current;
      let shown = 0;
      g.querySelectorAll(".card").forEach((c) => {
        const ok = inCat && (!q || c.dataset.search.includes(q));
        c.classList.toggle("hide", !ok);
        if (ok) shown++;
      });
      g.hidden = shown === 0;
      total += shown;
    });
    empty.hidden = total !== 0;
  }

  function select(id, push) {
    if (!ids.has(id)) id = "all";
    current = id;
    tabs.forEach((t) => {
      const on = t.dataset.filter === id;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", String(on));
    });
    if (push) history.replaceState(null, "", id === "all" ? "#software" : `#${id}`);
    apply();
  }

  // Auto-scroll the category tabs when they don't all fit (mobile), so visitors see every category.
  const tabsEl = document.querySelector(".tabs");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (tabsEl && !reduce) {
    let dir = 1, pausedUntil = 0, stopped = false, last = 0, pos = tabsEl.scrollLeft;
    const pause = (ms) => { pausedUntil = performance.now() + ms; };
    ["pointerdown", "touchstart", "wheel", "mouseenter"].forEach((ev) => tabsEl.addEventListener(ev, () => { pause(5000); pos = tabsEl.scrollLeft; }, { passive: true }));
    tabsEl.addEventListener("scroll", () => { if (performance.now() < pausedUntil) pos = tabsEl.scrollLeft; }, { passive: true });
    const step = (t) => {
      if (stopped) return;
      const dt = last ? Math.min(t - last, 50) : 0; last = t;
      const max = tabsEl.scrollWidth - tabsEl.clientWidth;
      if (max > 4 && t > pausedUntil) {
        pos += dir * dt * 0.035;
        if (pos >= max) { pos = max; dir = -1; pause(1200); }
        if (pos <= 0) { pos = 0; dir = 1; pause(1200); }
        tabsEl.scrollLeft = html.dir === "rtl" ? -pos : pos;
      }
      requestAnimationFrame(step);
    };
    pause(1500);
    requestAnimationFrame(step);
    tabs.forEach((t) => t.addEventListener("click", () => {
      stopped = true;
      t.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }));
  }

  const goToGrid = () => document.getElementById("software").scrollIntoView({ behavior: "smooth" });
  tabs.forEach((t) => t.addEventListener("click", () => select(t.dataset.filter, true)));
  input.addEventListener("input", apply);
  document.querySelectorAll("[data-jump]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    select(a.dataset.jump, true);
    goToGrid();
  }));
  function fromHash() {
    const id = location.hash.slice(1);
    if (ids.has(id) && id !== "all") { select(id, false); goToGrid(); }
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();
  apply();
})();
