// Calculators on /tools/<slug>/. Formulas are explained on each page (src/tools.mjs).
(() => {
  const box = document.querySelector("[data-tool]");
  if (!box) return;
  const kind = box.dataset.tool;
  const inputs = [...box.querySelectorAll("input,select")];
  const rs = (n) => (n < 0 ? "-Rs " : "Rs ") + Math.abs(Math.round(n)).toLocaleString("en-US");
  const one = (n, u) => (Math.round(n * 10) / 10).toLocaleString("en-US") + " " + u;

  const emi = (amount, yearly, months, method) => {
    const r = yearly / 1200;
    if (method === "reducing" && r > 0) return (amount * r) / (1 - Math.pow(1 + r, -months));
    return (amount * (1 + r * (method === "reducing" ? 0 : months))) / months;
  };

  const calc = {
    savings(v) {
      const km = v.km * v.days, petrol = (km / v.kmpl) * v.petrol, charge = (km / v.range) * v.full * v.rate;
      return { main: rs(petrol - charge), petrolCost: rs(petrol), chargeCost: rs(charge), oneCharge: rs(v.full * v.rate), year: rs((petrol - charge) * 12) };
    },
    emi(v) {
      const amount = Math.max(0, v.price - v.down), months = Math.max(1, Math.round(v.months));
      const plan = (m) => { const p = emi(amount, v.markup, m, v.method); return { p, markup: p * m - amount, total: v.down + p * m }; };
      const mine = plan(months);
      const body = box.querySelector("tbody");
      body.replaceChildren(...[...new Set([6, 12, 24, months])].sort((a, b) => a - b).map((m) => {
        const x = plan(m), tr = document.createElement("tr");
        if (m === months) tr.className = "on";
        [m + " months", rs(x.p), rs(x.markup), rs(x.total)].forEach((c) => { const td = document.createElement("td"); td.textContent = c; tr.append(td); });
        return tr;
      }));
      return { main: rs(mine.p), financed: rs(amount), markupRs: rs(mine.markup), total: rs(mine.total) };
    },
    solar(v) {
      const perKw = v.sun * 0.8, made = v.kw * perKw, spare = Math.max(0, made - v.home), need = (v.commute * v.per100) / 100;
      const extra = Math.max(0, (v.home + need - made) / perKw);
      return { main: Math.round((spare / v.per100) * 100).toLocaleString("en-US") + " km", made: one(made, "units"), spare: one(spare, "units"), need: one(need, "units"), extra: extra > 0.04 ? one(Math.ceil(extra * 10) / 10, "kW") : "0 kW" };
    },
  };

  function run() {
    const v = {};
    let ok = true;
    inputs.forEach((el) => {
      const isNum = el.type === "number", n = parseFloat(el.value);
      const bad = isNum && (!Number.isFinite(n) || n < 0 || (n === 0 && !el.hasAttribute("data-zero")) || (el.max && n > +el.max) || (el.name === "down" && n >= +box.querySelector("[name=price]").value));
      el.setAttribute("aria-invalid", String(!!bad));
      if (bad) ok = false;
      v[el.name] = el.name === "method" ? el.value : n;
    });
    const res = ok ? calc[kind](v) : null;
    box.querySelectorAll("[data-out]").forEach((el) => (el.textContent = res ? res[el.dataset.out] : "–"));
    if (!res) return;
    const lines = [...box.querySelectorAll("[data-line]")].map((el) => el.querySelector("[data-i18n]").textContent + ": " + el.querySelector("[data-out]").textContent);
    const plan = kind === "emi" ? ["Bike price: " + rs(v.price), "Down payment: " + rs(v.down), "Plan: " + v.months + " months"] : [];
    box.querySelector(".tool-share").href = "https://wa.me/?text=" + encodeURIComponent([box.dataset.name, ...plan, ...lines, location.origin + location.pathname].join("\n"));
  }
  inputs.forEach((el) => el.addEventListener("input", run));
  run();
})();
