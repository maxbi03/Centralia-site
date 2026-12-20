/* =====================================================================
   CENTRALIA — interactions (JavaScript vanilla, sans dépendance)
   ===================================================================== */
(function () {
  "use strict";
  var D = window.CENTRALIA || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var fmtKm = function (k) { return k.toFixed(1).replace(".", ","); };
  var hh = function (t) { return t.replace(":00", "") + "H"; };

  /* ---------- Heure locale + statut d'ouverture ---------- */
  function zurichNow() {
    var p = new Intl.DateTimeFormat("fr-CH", { timeZone: D.timezone || "Europe/Zurich", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
      .formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    return { h: +o.hour % 24, m: +o.minute, s: +o.second, txt: o.hour + ":" + o.minute + ":" + o.second };
  }
  function toMin(t) { var a = t.split(":"); return +a[0] * 60 + +a[1]; }
  function tick() {
    var n = zurichNow();
    $$("[data-clock]").forEach(function (el) { el.textContent = n.txt; });
    var range = hh(D.open || "06:00") + "–" + hh(D.close || "23:00");
    var label, closed = false;
    if (!D.live) {
      label = "Ouverture prévue " + (D.openingLabel || "") + " — 7J/7 · Accès libre " + range;
    } else {
      var now = n.h * 60 + n.m, isOpen = now >= toMin(D.open) && now < toMin(D.close);
      closed = !isOpen;
      label = isOpen ? "Ouvert 7J/7 — Accès libre " + range : "Fermé — Réouverture à " + D.open;
    }
    $$("[data-status]").forEach(function (el) {
      el.textContent = label;
      var box = el.closest(".live"); if (box) box.classList.toggle("live--closed", closed);
    });
  }

  /* ---------- Menu mobile ---------- */
  function menu() {
    var b = $(".menu-btn"), nav = $("#nav");
    if (!b || !nav) return;
    b.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      b.setAttribute("aria-expanded", open);
      b.firstChild.nodeValue = open ? "Fermer " : "Menu ";
    });
  }

  /* ---------- Mercuriale ---------- */
  var STOCK = { ok: "En stock", low: "Bientôt épuisé", out: "Épuisé" };
  function mercuriale() {
    var body = $("#merc-body"), bar = $("#merc-filters");
    if (!body || !D.products) return;
    body.innerHTML = D.products.map(function (p) {
      return '<tr data-cat="' + esc(p.cat) + '">' +
        '<td class="merc__name">' + esc(p.name) + '</td>' +
        '<td class="merc__farm">' + esc(p.farm) + '</td>' +
        '<td class="merc__cat"><span class="tag tag--meadow">' + esc(p.cat) + '</span></td>' +
        '<td class="merc__dist merc__mono merc__num">' + fmtKm(p.km) + ' km</td>' +
        '<td class="merc__stock"><span class="stock stock--' + p.stock + '">' + STOCK[p.stock] + '</span></td>' +
        '</tr>';
    }).join("");
    var cats = [];
    D.products.forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
    var count = function (c) { return D.products.filter(function (p) { return !c || p.cat === c; }).length; };
    bar.innerHTML = ['<button type="button" data-f="" aria-pressed="true">Tout<span class="count">' + count() + '</span></button>']
      .concat(cats.map(function (c) { return '<button type="button" data-f="' + esc(c) + '" aria-pressed="false">' + esc(c) + '<span class="count">' + count(c) + '</span></button>'; }))
      .join("");
    bar.addEventListener("click", function (e) {
      var btn = e.target.closest("button"); if (!btn) return;
      var f = btn.getAttribute("data-f");
      $$("button", bar).forEach(function (x) { x.setAttribute("aria-pressed", x === btn ? "true" : "false"); });
      $$("tr", body).forEach(function (tr) { tr.hidden = !!f && tr.getAttribute("data-cat") !== f; });
      var out = $("#merc-count"); if (out) out.textContent = count(f) + " produits";
    });
    var out = $("#merc-count"); if (out) out.textContent = count() + " produits";
  }

  /* ---------- Fermes ---------- */
  function farms() {
    var box = $("#farms");
    if (!box || !D.farms) return;
    box.innerHTML = D.farms.map(function (f, i) {
      return '<article class="cell c-4 t-12 farm tall">' +
        '<div class="item__top"><span class="sec-num">Ferme ' + String(i + 1).padStart(2, "0") + '</span><span class="tag">Fiche d\'exemple</span></div>' +
        '<div class="farm__km">' + fmtKm(f.km) + '<small>KM</small></div>' +
        '<div><div class="farm__name">' + esc(f.name) + '</div><div class="merc__farm">' + esc(f.specialty) + '</div></div>' +
        '<p class="farm__story">' + esc(f.story) + '</p>' +
        '<ul class="spec farm__spec"><li><span>Origine</span><b>' + esc(f.place) + '</b></li><li><span>Jusqu\'à l\'épicerie</span><b>' + fmtKm(f.km) + ' km</b></li></ul>' +
        '</article>';
    }).join("");
  }

  /* ---------- Infos techniques ---------- */
  function facts() {
    var c = D.lat.toFixed(2) + "°N · " + D.lon.toFixed(2) + "°E";
    $$("[data-coords]").forEach(function (el) { el.textContent = c; });
    $$("[data-alt]").forEach(function (el) { el.textContent = "Alt. " + D.altitude; });
    $$("[data-fridge]").forEach(function (el) { el.textContent = D.fridge; });
    $$("[data-hours]").forEach(function (el) { el.textContent = D.open + "–" + D.close; });
    $$("[data-place]").forEach(function (el) { el.textContent = D.place; });
  }

  /* ---------- Formulaire de contact ---------- */
  function contact() {
    var form = $("#contact-form");
    if (!form) return;
    var EMAIL = form.getAttribute("data-to");
    var s = new URLSearchParams(location.search).get("sujet");
    if (s && form.sujet.querySelector('option[value="' + s + '"]')) form.sujet.value = s;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var label = form.sujet.options[form.sujet.selectedIndex].text;
      var subject = "[Site] " + label + (form.lieu.value ? " – " + form.lieu.value : "");
      var body = form.message.value + "\n\n—\n" + form.nom.value + "\n" + form.email.value;
      location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  facts(); tick(); setInterval(tick, 1000);
  menu(); mercuriale(); farms(); contact();
})();
