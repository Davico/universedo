/* Zajedničko za sve strane: podaci o radnji u zaglavlju i podnožju, cene, kapacitet. */
(function () {
  const C = window.CONFIG;
  window.$ = s => document.querySelector(s);
  window.esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  window.fmt = n => Math.round(n).toLocaleString("sr-RS") + " " + C.order.currency;
  window.WD = ["ned", "pon", "uto", "sre", "čet", "pet", "sub"];
  window.MO = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "avg", "sep", "okt", "nov", "dec"];
  window.dkey = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  window.addDays = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; };
  window.fromPrice = c => {
    const size = c ? (C.sizes.find(z => z.tiers === c.tiers) || C.sizes[0]) : C.sizes[0];
    const deco = c ? (C.decos.find(d => d.id === c.deco) || { price: 0 }) : { price: 0 };
    return fmt(size.kg * C.pricePerKg + deco.price);
  };
  /* Fotografija ako je klijent ima (c.photo u config.js), inače ilustracija iz podataka. */
  window.cakePic = (c, o = {}) => c.photo
    ? `<img class="photo" src="${esc(c.photo)}" alt="${esc(c.name)}" loading="lazy">`
    : cakeSVG(c, o);

  /* Demo zauzetost: u pravoj verziji broj porudžbina po danu dolazi sa servera. */
  const today = new Date();
  const seed = [[2, 5], [3, 6], [4, 2], [5, 6], [7, 3], [8, 4], [9, 6], [10, 1], [12, 5], [14, 2], [16, 6], [17, 3]];
  window.BOOKED = {}; seed.forEach(([o, n]) => { window.BOOKED[dkey(addDays(today, o))] = n; });
  window.dayStatus = d => {
    const k = dkey(d), off = Math.round((addDays(d, 0) - addDays(today, 0)) / 864e5);
    if (off < C.order.leadDays) return "prerano";
    if (C.order.closedWeekdays.includes(d.getDay())) return "zatvoreno";
    return (BOOKED[k] || 0) >= C.order.capacityPerDay ? "puno" : "slobodno";
  };
  window.TODAY = today;

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-shop]").forEach(el => {
      const v = el.dataset.shop.split(".").reduce((o, k) => o && o[k], C);
      if (v != null) el.textContent = v;
    });
    const hours = $("#hours");
    if (hours) hours.innerHTML = C.shop.hours.map(([d, h]) => `<tr><td>${esc(d)}</td><td>${esc(h)}</td></tr>`).join("");
    document.querySelectorAll("[data-href]").forEach(a => { a.href = C.shop[a.dataset.href]; });
  });
})();
