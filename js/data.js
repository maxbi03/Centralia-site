/* =====================================================================
   DONNÉES DU SITE : c'est ici que tu modifies les infos sans toucher au design.
   ===================================================================== */

window.CENTRALIA = {
  /* Statut d'ouverture.
     live: false  -> le bandeau affiche « Ouverture prévue … » (avant le lancement)
     live: true   -> le bandeau calcule « Ouvert / Fermé » en direct selon les horaires */
  live: false,
  openingLabel: "2027",
  open:  "06:00",
  close: "23:00",
  timezone: "Europe/Zurich",

  /* Repères techniques (affichés dans la barre du haut et la carte) */
  place: "Tatroz · 1617 Attalens · FR",
  lat: 46.52,
  lon: 6.86,
  altitude: "≈ 780 m",
  fridge: "2–5 °C",

  /* Petits widgets « application » (accueil). Valeurs d'aperçu jusqu'à l'ouverture. */
  widgets: {
    bread: "Livré à 06:30",
    lockers: "En préparation",
    payment: "TWINT · Carte"
  },

  /* Image par catégorie de produit (remplace par tes photos : images/produits/xxx.jpg).
     Un produit peut aussi avoir son propre champ  photo: "images/produits/pain.jpg"  */
  categoryImages: {
    "Boulangerie": "images/produit-boulangerie.svg",
    "Laitier":     "images/produit-laitier.svg",
    "Légumes":     "images/produit-legumes.svg",
    "Viande":      "images/produit-viande.svg",
    "Épicerie":    "images/produit-epicerie.svg",
    "Boissons":    "images/produit-boissons.svg"
  },
  /* Nombre de produits affichés avant « Voir toute la sélection » */
  productsShown: 6,

  /* Les fermes de la page d'accueil (fiches d'exemple à remplacer) */
  farms: [
    { name: "Ferme laitière de la vallée", place: "Veveyse (FR)", km: 1.8,
      specialty: "Lait cru, yogourts, crème",
      story: "Un troupeau qui pâture à quelques minutes de l'épicerie. Le lait est livré le matin même." },
    { name: "Ferme maraîchère", place: "Veveyse (FR)", km: 4.6,
      specialty: "Légumes de saison, pommes de terre",
      story: "Des légumes cueillis la veille, avec la terre encore dessus. Ce qui ne pousse pas ici n'est pas sur l'étal." },
    { name: "Fromagerie d'alpage", place: "Préalpes fribourgeoises", km: 11.5,
      specialty: "Gruyère d'alpage, beurre de chalet",
      story: "Des meules fabriquées en été sur l'alpe, puis affinées lentement en cave." }
  ],

  /* La mercuriale (l'étal du moment).
     stock : "ok" = en stock · "low" = bientôt épuisé · "out" = épuisé */
  products: [
    { name: "Pain au levain 600 g",      farm: "Boulangerie au levain",       cat: "Boulangerie", km: 3.2,  stock: "ok"  },
    { name: "Tresse au beurre",          farm: "Boulangerie au levain",       cat: "Boulangerie", km: 3.2,  stock: "low" },
    { name: "Croissants (sa–di)",        farm: "Boulangerie au levain",       cat: "Boulangerie", km: 3.2,  stock: "out" },
    { name: "Lait cru 1 L",              farm: "Ferme laitière de la vallée", cat: "Laitier",     km: 1.8,  stock: "ok", photo: "images/produit-lait.svg" },
    { name: "Yogourt nature",            farm: "Ferme laitière de la vallée", cat: "Laitier",     km: 1.8,  stock: "ok", photo: "images/produit-lait.svg" },
    { name: "Gruyère d'alpage 250 g",    farm: "Fromagerie d'alpage",         cat: "Laitier",     km: 11.5, stock: "ok"  },
    { name: "Beurre de chalet",          farm: "Fromagerie d'alpage",         cat: "Laitier",     km: 11.5, stock: "low" },
    { name: "Carottes en botte",         farm: "Ferme maraîchère",            cat: "Légumes",     km: 4.6,  stock: "ok"  },
    { name: "Pommes de terre 1 kg",      farm: "Ferme maraîchère",            cat: "Légumes",     km: 4.6,  stock: "ok"  },
    { name: "Salade de saison",          farm: "Ferme maraîchère",            cat: "Légumes",     km: 4.6,  stock: "low" },
    { name: "Pommes Gala",               farm: "Verger de la Riviera",        cat: "Légumes",     km: 9.0,  stock: "ok"  },
    { name: "Saucisse aux choux",        farm: "Boucherie artisanale",        cat: "Viande",      km: 7.4,  stock: "ok"  },
    { name: "Viande séchée",             farm: "Boucherie artisanale",        cat: "Viande",      km: 7.4,  stock: "low" },
    { name: "Miel de montagne",          farm: "Rucher des Préalpes",         cat: "Épicerie",    km: 6.0,  stock: "ok"  },
    { name: "Pâtes artisanales",         farm: "Atelier de pâtes",            cat: "Épicerie",    km: 15.0, stock: "ok"  },
    { name: "Jus de pomme 1 L",          farm: "Verger de la Riviera",        cat: "Boissons",    km: 9.0,  stock: "ok"  },
    { name: "Chasselas de Lavaux",       farm: "Vigneron de Lavaux",          cat: "Boissons",    km: 12.0, stock: "out" }
  ]
};
