/* =====================================================================
   DONNÉES DU SITE : modifie ici les magasins, les offres et les contacts.
   ===================================================================== */
window.CENTRALIA = {
  timezone: "Europe/Zurich",

  /* Assistance téléphonique : laisse vide tant que le numéro n'existe pas.
     Exemple : phone: "+41 21 000 00 00"  (le numéro s'affichera partout sur le site) */
  phone: "",
  email: "contact@centralia.ch",

  /* ---------------- Magasins ----------------
     live: false -> « Ouverture … » ; live: true -> statut Ouvert/Fermé calculé en direct.
     example: true -> format d'exemple (pas un vrai magasin), affiché comme tel. */
  stores: [
    {
      id: "tatroz", name: "Épicerie de Tatroz", village: "Tatroz", canton: "FR",
      address: "Tatroz, 1617 Attalens", addressNote: "Adresse exacte communiquée à l'ouverture",
      npa: ["1617", "1616"], keywords: ["tatroz", "attalens", "veveyse"],
      live: false, opening: "2027", open: "06:00", close: "23:00",
      network: "La Petite Épicerie",
      services: ["Produits frais & locaux", "Paiement TWINT ou carte", "Casiers réfrigérés (prévu)"]
    },
    { id: "centre", example: true, name: "Épicerie du Centre", village: "Village à définir", canton: "VD/FR",
      services: ["Dépôt de pain du matin", "Casiers réfrigérés", "Place de parc"],
      note: "Format pour un centre de village, à côté de l'administration ou de l'église." },
    { id: "gare", example: true, name: "Épicerie de la Gare", village: "Village à définir", canton: "VD/FR",
      services: ["Ouvert dès 06h00 pour les pendulaires", "Casiers à colis", "Café à emporter"],
      note: "Format pour une halte ferroviaire ou un arrêt de bus fréquenté." },
    { id: "hameau", example: true, name: "Épicerie du Hameau", village: "Village à définir", canton: "VD/FR",
      services: ["Petit format, essentiels du quotidien", "Livraison aux aînés", "Produits de la ferme voisine"],
      note: "Petit format pour les hameaux sans aucun commerce." }
  ],

  /* ---------------- Offres de la semaine (prix indicatifs d'exemple) ---------------- */
  offerTabs: ["Produits frais", "Boulangerie du matin", "Paniers famille", "Terroir local"],
  offers: [
    { tab: "Produits frais", name: "Lait entier pasteurisé", unit: "1 L", origin: "Fribourg", producer: "Laiterie de la région", price: 1.95, img: "images/produit-lait.svg" },
    { tab: "Produits frais", name: "Carottes de saison", unit: "1 kg", origin: "Fribourg", producer: "Ferme maraîchère", price: 2.90, img: "images/produit-legumes.svg" },
    { tab: "Produits frais", name: "Yogourt nature", unit: "4 × 125 g", origin: "Vaud", producer: "Ferme laitière", price: 3.40, img: "images/produit-lait.svg" },
    { tab: "Produits frais", name: "Pommes Gala", unit: "1 kg", origin: "Vaud", producer: "Verger de la Riviera", price: 3.80, img: "images/produit-boissons.svg" },

    { tab: "Boulangerie du matin", name: "Pain mi-blanc", unit: "500 g", origin: "Fribourg", producer: "Boulangerie du village", price: 3.20, img: "images/produit-boulangerie.svg", badge: "Livré à 06h30" },
    { tab: "Boulangerie du matin", name: "Pain au levain", unit: "600 g", origin: "Fribourg", producer: "Boulangerie du village", price: 5.20, img: "images/produit-boulangerie.svg", badge: "Livré à 06h30" },
    { tab: "Boulangerie du matin", name: "Tresse au beurre", unit: "400 g", origin: "Fribourg", producer: "Boulangerie du village", price: 4.90, img: "images/produit-boulangerie.svg", badge: "Week-end" },
    { tab: "Boulangerie du matin", name: "Croissants au beurre", unit: "4 pièces", origin: "Vaud", producer: "Boulangerie de la Riviera", price: 5.60, img: "images/produit-boulangerie.svg" },

    { tab: "Paniers famille", name: "Panier petit-déjeuner", unit: "4 personnes", origin: "Suisse", producer: "Sélection Centralia", price: 24.50, img: "images/produit-epicerie.svg", badge: "Offre famille" },
    { tab: "Paniers famille", name: "Panier légumes de la semaine", unit: "≈ 4 kg", origin: "Fribourg", producer: "Ferme maraîchère", price: 22.00, img: "images/produit-legumes.svg", badge: "Offre famille" },
    { tab: "Paniers famille", name: "Panier raclette", unit: "4 personnes", origin: "Fribourg", producer: "Fromagerie d'alpage", price: 39.00, img: "images/produit-laitier.svg", badge: "Offre famille" },
    { tab: "Paniers famille", name: "Panier goûter des enfants", unit: "6 portions", origin: "Suisse", producer: "Sélection Centralia", price: 12.90, img: "images/produit-boissons.svg", badge: "Offre famille" },

    { tab: "Terroir local", name: "Gruyère d'alpage", unit: "250 g", origin: "Fribourg", producer: "Fromagerie d'alpage", price: 7.90, img: "images/produit-laitier.svg" },
    { tab: "Terroir local", name: "Miel de montagne", unit: "500 g", origin: "Fribourg", producer: "Rucher des Préalpes", price: 14.50, img: "images/produit-epicerie.svg" },
    { tab: "Terroir local", name: "Saucisse aux choux", unit: "≈ 400 g", origin: "Vaud", producer: "Boucherie artisanale", price: 11.80, img: "images/produit-viande.svg" },
    { tab: "Terroir local", name: "Jus de pomme", unit: "1 L", origin: "Vaud", producer: "Verger de la Riviera", price: 3.90, img: "images/produit-boissons.svg" }
  ]
};
