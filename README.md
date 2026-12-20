# Centralia, site web

Plateforme de l'enseigne Centralia : des épiceries de village autonomes, ouvertes 7j/7. Le premier magasin est à Tatroz (FR), dans le réseau La Petite Épicerie.

Design « Enseigne suisse moderne & nature » :
- **Couleurs** : blanc et lin `#F5F3EE`, vert forêt `#1B4332`, noyer `#7F5539`, bois clair `#EDE0D4`, émeraude `#2D6A4F` pour les statuts, ambre `#E09F3E` pour la signalétique et les actions.
- **Polices** : Plus Jakarta Sans pour les titres, DM Sans pour le texte, JetBrains Mono pour les horaires et les prix.
- **Accessibilité** : textes en 18 px, boutons de 52 px de haut, toujours avec un libellé.

## Pages

| Page | Contenu |
|---|---|
| `index.html` | Accueil : recherche par NPA, accès aux 4 rubriques, engagements |
| `magasins.html` | Nos magasins : recherche, magasin choisi, réseau |
| `produits.html` | Nos produits : offres à onglets, rayons |
| `comment-ca-marche.html` | Comment ça marche ? : 3 étapes, sans smartphone, confiance |
| `aide.html` | Assistance et aide seniors : pas à pas, sans smartphone, FAQ |
| `communes.html` | Ouvrir un point de vente |
| `producteurs.html`, `services.html`, `a-propos.html`, `contact.html`, `mentions-legales.html` | Pages annexes |

## Modifier les infos : `js/data.js`

| Réglage | Effet |
|---|---|
| `phone` | **Numéro d'assistance** (barre du haut et pied de page). Vide tant qu'il n'existe pas : le site affiche « bientôt ». Dès qu'il est rempli, il apparaît partout et se compose d'un clic. |
| `stores` | Magasins. `live: true` à l'ouverture pour le statut Ouvert/Fermé en direct. `npa` et `keywords` servent à la recherche. `example: true` signale un format d'exemple. |
| `offerTabs`, `offers` | Onglets et cartes des offres de la semaine : nom, unité, canton, producteur, prix, image, badge. |

⚠️ **À vérifier avant de communiquer :**
- Les offres et les prix sont des exemples, signalés comme tels sur le site.
- Seul Tatroz est un vrai magasin ; les trois autres sont des formats d'exemple sans village.
- Confirme avec La Petite Épicerie : l'entrée par carte bancaire, le badge, le paiement à la borne et les horaires 06h–23h.

## Mise en ligne

GitHub Pages : Settings → Pages → `main` / `(root)`. Chaque `git push` met le site à jour.
