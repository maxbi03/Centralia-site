/* =====================================================================
   CENTRALIA — interactions (JavaScript vanilla)
   ===================================================================== */
(function () {
  "use strict";
  var D = window.CENTRALIA || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var km = function (k) { return k.toFixed(1) + " km"; };
  var h = function (t) { return t.slice(0, 2) + "h"; };

  /* ---------- Heure de Tatroz + statut ---------- */
  function now() {
    var parts = new Intl.DateTimeFormat("fr-CH", { timeZone: D.timezone || "Europe/Zurich", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    return { min: (+o.hour % 24) * 60 + +o.minute, txt: o.hour + ":" + o.minute };
  }
  function toMin(t) { var a = t.split(":"); return +a[0] * 60 + +a[1]; }
  function status() {
    var n = now(), range = h(D.open) + " – " + h(D.close);
    var s;
    if (!D.live) s = { cls: "pill--ambre", txt: "Ouverture " + D.openingLabel + " · " + h(D.open) + "–" + h(D.close), short: "Ouverture " + D.openingLabel, row: "soon" };
    else if (n.min >= toMin(D.open) && n.min < toMin(D.close)) s = { cls: "", txt: "Ouvert 7j/7 (" + range + ")", short: "Ouvert · accès libre", row: "ok" };
    else s = { cls: "pill--ambre", txt: "Fermé · ouvre à " + h(D.open), short: "Fermé · ouvre à " + h(D.open), row: "soon" };
    $$("[data-pill]").forEach(function (el) {
      el.className = "pill " + s.cls;
      el.innerHTML = '<span class="pill__dot" aria-hidden="true"></span>' + esc(s.txt);
    });
    $$("[data-status-short]").forEach(function (el) { el.textContent = s.short; el.className = s.row; });
    $$("[data-clock]").forEach(function (el) { el.textContent = n.txt; });
  }

  function facts() {
    var W = D.widgets || {};
    $$("[data-hours]").forEach(function (el) { el.textContent = D.open + " – " + D.close; });
    $$("[data-bread]").forEach(function (el) { el.textContent = W.bread || ""; });
    $$("[data-lockers]").forEach(function (el) { el.textContent = W.lockers || ""; });
    $$("[data-payment]").forEach(function (el) { el.textContent = W.payment || ""; });
    $$("[data-coords]").forEach(function (el) { el.textContent = D.lat.toFixed(2) + "° N · " + D.lon.toFixed(2) + "° E"; });
    $$("[data-alt]").forEach(function (el) { el.textContent = D.altitude; });
  }

  /* ---------- Menu mobile ---------- */
  function menu() {
    var b = $(".menu-btn"), nav = $("#nav-links");
    if (!b || !nav) return;
    b.addEventListener("click", function () { b.setAttribute("aria-expanded", nav.classList.toggle("is-open")); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("is-open"); }); });
  }

  /* ---------- Produits & producteurs ---------- */
  var STOCK = { ok: ["En stock", ""], low: ["Bientôt épuisé", "stock--low"], out: ["Épuisé", "stock--out"] };
  function products() {
    var grid = $("#products"), bar = $("#filters"), more = $("#more"), count = $("#count");
    if (!grid || !D.products) return;
    // ordre « vitrine » : une catégorie après l'autre, pour une sélection variée
    var cats = [], byCat = {};
    D.products.forEach(function (p) { if (!byCat[p.cat]) { byCat[p.cat] = []; cats.push(p.cat); } byCat[p.cat].push(p); });
    var list = [], i = 0, left = D.products.length;
    while (left) { cats.forEach(function (c) { if (byCat[c][i]) { list.push(byCat[c][i]); left--; } }); i++; }
    var img = D.categoryImages || {};
    grid.innerHTML = list.map(function (p) {
      var st = STOCK[p.stock] || STOCK.ok;
      return '<article class="product" data-cat="' + esc(p.cat) + '">' +
        '<div class="photo"><img src="' + esc(p.photo || img[p.cat] || "") + '" alt="' + esc(p.name) + '" loading="lazy" width="400" height="300"></div>' +
        '<div class="product__meta"><div><h3>' + esc(p.name) + '</h3><div class="product__farm">' + esc(p.farm) + '</div></div>' +
        '<span class="product__km">' + km(p.km) + '</span></div>' +
        '<span class="stock ' + st[1] + '">' + st[0] + '</span></article>';
    }).join("");
    var cards = $$(".product", grid), filter = "", expanded = false, N = D.productsShown || 6;
    function render() {
      var shown = 0, total = 0;
      cards.forEach(function (c) {
        var match = !filter || c.getAttribute("data-cat") === filter;
        if (match) total++;
        var vis = match && (filter || expanded || shown < N);
        if (vis) shown++;
        c.hidden = !vis;
      });
      if (more) { more.hidden = !!filter || expanded || total <= N; }
      if (count) count.textContent = shown + " / " + D.products.length + " produits affichés";
    }
    bar.innerHTML = ['<button type="button" aria-pressed="true" data-f="">Tout</button>']
      .concat(cats.map(function (c) { return '<button type="button" aria-pressed="false" data-f="' + esc(c) + '">' + esc(c) + '</button>'; })).join("");
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      filter = b.getAttribute("data-f");
      $$("button", bar).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      render();
    });
    if (more) more.addEventListener("click", function () { expanded = true; render(); });
    render();
  }

  /* ---------- Formulaire de contact ---------- */
  function contact() {
    var form = $("#contact-form"); if (!form) return;
    var to = form.getAttribute("data-to");
    var s = new URLSearchParams(location.search).get("sujet");
    if (s && form.sujet.querySelector('option[value="' + s + '"]')) form.sujet.value = s;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var label = form.sujet.options[form.sujet.selectedIndex].text;
      var subject = "[Site] " + label + (form.lieu.value ? " – " + form.lieu.value : "");
      var body = form.message.value + "\n\n—\n" + form.nom.value + "\n" + form.email.value;
      location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  facts(); status(); setInterval(status, 15000);
  menu(); products(); contact();
})();
