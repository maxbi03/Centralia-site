/* =====================================================================
   CENTRALIA — interactions (JavaScript vanilla, sans dépendance)
   ===================================================================== */
(function () {
  "use strict";
  var D = window.CENTRALIA || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ICON = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var I_CHECK = ICON('<path d="M5 12.5l4.5 4.5L19 7.5"/>');
  var I_PIN = ICON('<path d="M12 21s-7-6-7-12a7 7 0 0114 0c0 6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>');
  var I_PLUS = ICON('<path d="M12 5v14M5 12h14"/>');
  var CH = '<svg class="ch" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="4" fill="#D52B1E"/><path d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z" fill="#fff"/></svg>';
  var stores = (D.stores || []);
  var real = stores.filter(function (s) { return !s.example; });

  /* ---------- Statut d'un magasin ---------- */
  function zurichMinutes() {
    var p = new Intl.DateTimeFormat("fr-CH", { timeZone: D.timezone || "Europe/Zurich", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    return (+o.hour % 24) * 60 + +o.minute;
  }
  var toMin = function (t) { var a = t.split(":"); return +a[0] * 60 + +a[1]; };
  var hhmm = function (t) { return t.replace(":", "h"); };
  function statusOf(s) {
    if (s.example) return { cls: "status--example", a: "Format d'exemple", b: "Recherche de commune", line: "" };
    var range = s.open + " – " + s.close;
    if (!s.live) return { cls: "status--soon", a: "Ouverture " + s.opening, b: range, line: "Ouverture prévue en " + s.opening, st: "" };
    var m = zurichMinutes(), open = m >= toMin(s.open) && m < toMin(s.close);
    return open ? { cls: "status--open", a: "Ouvert 7j/7", b: range, line: "Ouvert jusqu'à " + hhmm(s.close), st: "is-open" }
                : { cls: "status--closed", a: "Fermé", b: "Ouvre à " + s.open, line: "Fermé · ouvre à " + hhmm(s.open), st: "is-closed" };
  }
  function statusHTML(s, extra) {
    var st = statusOf(s);
    return '<span class="status ' + st.cls + (extra ? " " + extra : "") + '"><span><span class="status__sq" aria-hidden="true"></span>' + esc(st.a) + "</span><span>" + esc(st.b) + "</span></span>";
  }

  /* ---------- Magasin choisi ---------- */
  var current = real[0];
  try { var saved = localStorage.getItem("centralia-store"); real.forEach(function (s) { if (s.id === saved) current = s; }); } catch (e) {}
  function setStore(id) {
    real.forEach(function (s) { if (s.id === id) current = s; });
    try { localStorage.setItem("centralia-store", current.id); } catch (e) {}
    paintStore();
  }
  function paintStore() {
    if (!current) return;
    $$("[data-store-status]").forEach(function (el) { el.innerHTML = statusHTML(current, el.hasAttribute("data-dark") ? "status--on-dark" : ""); });
    var st = statusOf(current);
    $$("[data-store-line]").forEach(function (el) { el.textContent = st.line; el.className = "utility__state " + (st.st || ""); });
    $$("[data-store-village]").forEach(function (el) { el.textContent = current.village; });
    $$("[data-store-pick]").forEach(function (b) { b.setAttribute("aria-current", b.getAttribute("data-store-pick") === current.id ? "true" : "false"); });
    $$("[data-store-name]").forEach(function (el) { el.textContent = current.name; });
    $$("[data-store-address]").forEach(function (el) { el.textContent = current.address; });
    $$("[data-store-hours]").forEach(function (el) { el.textContent = current.open + " – " + current.close; });
    $$("[data-store-network]").forEach(function (el) { el.textContent = current.network || "—"; });
    $$("[data-store-opening]").forEach(function (el) { el.textContent = current.live ? "Ouvert" : "Ouverture " + current.opening; });
    $$("select[data-store-select]").forEach(function (sel) { sel.value = current.id; });
  }
  function picker() {
    var btn = $("#store-change"), panel = $("#store-panel");
    if (btn && panel) {
      panel.innerHTML = real.map(function (s) { return '<button type="button" data-store-pick="' + esc(s.id) + '">' + esc(s.name) + "<small>" + esc(s.canton) + "</small></button>"; }).join("") +
        "<span>Autres villages : bientôt</span>";
      btn.addEventListener("click", function () { var o = panel.hidden; panel.hidden = !o; btn.setAttribute("aria-expanded", o); });
      panel.addEventListener("click", function (e) { var b = e.target.closest("[data-store-pick]"); if (!b) return; setStore(b.getAttribute("data-store-pick")); panel.hidden = true; btn.setAttribute("aria-expanded", "false"); });
      document.addEventListener("click", function (e) { if (!panel.hidden && !e.target.closest(".utility__store")) { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); } });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); } });
    }
    paintStore();
    setInterval(paintStore, 30000);
  }

  /* ---------- Recherche par NPA ou village ---------- */
  function finder() {
    var form = $("#finder"); if (!form) return;
    var out = $("#finder-result");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = form.q.value.trim().toLowerCase();
      if (!q) { form.q.focus(); return; }
      var hit = real.filter(function (s) {
        return (s.npa || []).indexOf(q) >= 0 || (s.keywords || []).some(function (k) { return k.indexOf(q) === 0 || q.indexOf(k) >= 0; });
      })[0];
      out.hidden = false;
      if (hit) {
        setStore(hit.id);
        out.innerHTML = '<strong>' + esc(hit.name) + '</strong><br>' + esc(hit.address) + '<br>' + statusHTML(hit) +
          '<br><a class="btn btn--primary" href="magasins.html#acces">Voir ce magasin</a>';
      } else {
        out.innerHTML = "<strong>Pas encore de magasin près de « " + esc(form.q.value.trim()) + " ».</strong><br>Notre premier magasin ouvre à Tatroz (FR). Vous aimeriez une épicerie dans votre village ?" +
          '<br><a class="btn btn--ambre" href="contact.html?sujet=lieu">Proposer mon village</a>';
      }
    });
  }

  /* ---------- Réseau de magasins ---------- */
  function network() {
    var box = $("#stores"); if (!box) return;
    box.innerHTML = stores.map(function (s) {
      var li = (s.services || []).map(function (x) { return "<li>" + I_CHECK + "<span>" + esc(x) + "</span></li>"; }).join("");
      if (s.example) {
        return '<article class="store store--example"><div class="store__head"><div class="store__pin">' + I_PLUS + '</div><span class="badge badge--gris">Exemple de format</span></div>' +
          "<h3>" + esc(s.name) + '</h3><p class="store__addr">' + esc(s.village) + " · " + esc(s.canton) + "</p>" + statusHTML(s) +
          '<p class="store__addr">' + esc(s.note) + "</p><ul>" + li + '</ul><a class="btn btn--outline" href="communes.html">Accueillir ce magasin</a></article>';
      }
      return '<article class="store store--main"><div class="store__head"><div class="store__pin">' + I_PIN + '</div><span class="badge badge--vert">Premier magasin</span></div>' +
        "<h3>" + esc(s.name) + '</h3><p class="store__addr">' + esc(s.address) + "<br><small>" + esc(s.addressNote || "") + "</small></p>" + statusHTML(s) +
        "<ul>" + li + '</ul><a class="btn btn--primary" href="#acces" data-pick="' + esc(s.id) + '">Voir ce magasin</a></article>';
    }).join("");
    $$("[data-pick]", box).forEach(function (a) { a.addEventListener("click", function () { setStore(a.getAttribute("data-pick")); }); });
  }

  /* ---------- Offres à onglets ---------- */
  function offers() {
    var tabs = $("#tabs"), grid = $("#offers"); if (!tabs || !grid) return;
    var list = D.offers || [], names = D.offerTabs || [];
    tabs.innerHTML = names.map(function (n, i) { return '<button type="button" role="tab" aria-selected="' + (i === 0) + '" aria-controls="offers" data-tab="' + esc(n) + '">' + esc(n) + "</button>"; }).join("");
    function show(name) {
      $$("button", tabs).forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-tab") === name ? "true" : "false"); });
      grid.innerHTML = list.filter(function (o) { return o.tab === name; }).slice(0, 4).map(function (o) {
        return '<article class="offer"><div class="photo"><img src="' + esc(o.img) + '" alt="" loading="lazy" width="400" height="300">' +
          (o.badge ? '<span class="badge badge--ambre">' + esc(o.badge) + "</span>" : "") + "</div>" +
          '<div class="offer__body"><div class="offer__origin">' + CH + "Canton de " + esc(o.origin) + "</div>" +
          "<h3>" + esc(o.name) + '</h3><div class="offer__producer">' + esc(o.producer) + "</div>" +
          '<div class="offer__foot"><span class="offer__unit">' + esc(o.unit) + '</span><span class="offer__price">CHF ' + o.price.toFixed(2) + "</span></div></div></article>";
      }).join("");
    }
    tabs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) show(b.getAttribute("data-tab")); });
    show(names[0]);
  }

  /* ---------- Téléphone d'assistance ---------- */
  function phone() {
    $$("[data-phone]").forEach(function (el) {
      if (D.phone) { el.textContent = D.phone; el.classList.remove("is-empty"); if (el.tagName === "A") el.href = "tel:" + D.phone.replace(/\s/g, ""); }
      else { el.textContent = el.getAttribute("data-phone-empty") || "Numéro communiqué à l'ouverture"; el.classList.add("is-empty"); if (el.tagName === "A") el.removeAttribute("href"); }
    });
  }

  /* ---------- Menu mobile ---------- */
  function menu() {
    var b = $(".menu-btn"), m = $("#menu"); if (!b || !m) return;
    b.addEventListener("click", function () { var o = m.classList.toggle("is-open"); b.setAttribute("aria-expanded", o); });
  }

  /* ---------- Contact ---------- */
  function contact() {
    var form = $("#contact-form"); if (!form) return;
    var s = new URLSearchParams(location.search).get("sujet");
    if (s && form.sujet.querySelector('option[value="' + s + '"]')) form.sujet.value = s;
    form.addEventListener("submit", function (e) {
      e.preventDefault(); if (!form.reportValidity()) return;
      var label = form.sujet.options[form.sujet.selectedIndex].text;
      var subject = "[Site] " + label + (form.lieu.value ? " – " + form.lieu.value : "");
      var body = form.message.value + "\n\n—\n" + form.nom.value + "\n" + form.email.value + (form.tel && form.tel.value ? "\n" + form.tel.value : "");
      location.href = "mailto:" + (D.email || "") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  function newsletter() {
    var f = $("#newsletter"); if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault(); if (!f.reportValidity()) return;
      location.href = "mailto:" + (D.email || "") + "?subject=" + encodeURIComponent("Inscription : lettre d'information") +
        "&body=" + encodeURIComponent("Merci de m'inscrire à la lettre d'information hebdomadaire.\nAdresse : " + f.mail.value);
    });
  }

  newsletter(); picker(); finder(); network(); offers(); phone(); menu(); contact();
})();
