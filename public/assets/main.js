(() => {
  document.documentElement.classList.add("js");

  // Sticky nav shadow + mobile menu
  const nav = document.querySelector(".nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
  }

  // Reveal on scroll
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -40px 0px" })
    : null;
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  // Card hover spotlight
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // Category tabs + search (home page only)
  const grid = document.getElementById("grid");
  if (!grid) return;
  const cards = [...grid.querySelectorAll(".card")];
  const tabs = [...document.querySelectorAll(".tab")];
  const input = document.querySelector(".search input");
  const empty = document.querySelector(".empty");
  const intro = document.querySelector(".cat-intro");
  const ids = new Set(tabs.map((t) => t.dataset.filter));
  let current = "all";

  function apply() {
    const q = (input.value || "").trim().toLowerCase();
    let shown = 0;
    cards.forEach((c) => {
      const ok = (current === "all" || c.dataset.cat === current) && (!q || c.dataset.search.includes(q));
      c.classList.toggle("hide", !ok);
      if (ok) { shown++; c.classList.add("in"); }
    });
    empty.hidden = shown !== 0;
    const tab = tabs.find((t) => t.dataset.filter === current);
    const label = tab ? tab.textContent.replace(/\d+\s*$/, "").trim() : "";
    intro.innerHTML = "";
    const b = document.createElement("b");
    b.textContent = current === "all" ? "All software" : label;
    intro.append(b, ` · ${shown} result${shown === 1 ? "" : "s"}`);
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

  tabs.forEach((t) => t.addEventListener("click", () => select(t.dataset.filter, true)));
  input.addEventListener("input", apply);

  // Category tiles and #hash links jump to the filtered grid
  function fromHash(scroll) {
    const id = location.hash.slice(1);
    if (ids.has(id) && id !== "all") {
      select(id, false);
      if (scroll) document.getElementById("software").scrollIntoView({ behavior: "smooth" });
    }
  }
  document.querySelectorAll("[data-jump]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    select(a.dataset.jump, true);
    document.getElementById("software").scrollIntoView({ behavior: "smooth" });
  }));
  window.addEventListener("hashchange", () => fromHash(true));
  fromHash(true);
  if (current === "all") apply();
})();
