# Centralia, site web

Site de Centralia Sàrl (nom provisoire). L'accueil présente l'épicerie autonome de Tatroz, ouverte 7j/7, dans le réseau La Petite Épicerie. Les autres pages présentent les services, les communes, les producteurs et l'équipe.

Design « Minimalisme Alpin & Tech » :
- **Couleurs** : lin `#F7F5F0`, bois clair `#EAE3D5`, sauge `#E6ECE5`, vert sapin `#1E3A2F`, noyer `#6B4C35`. Les accents tech sont le vert menthe `#2E8B57` et l'ambre `#D97724`.
- **Polices** : Plus Jakarta Sans pour les titres, DM Sans pour le texte, JetBrains Mono pour les données.

Le site est en HTML, CSS et JavaScript pur, sans rien à installer.

## Modifier les infos : `js/data.js`

| Réglage | Effet |
|---|---|
| `live: false` | La pastille et le widget affichent « Ouverture 2027 ». **Passe à `true` à l'ouverture** pour afficher « Ouvert 7j/7 (06h – 23h) » ou « Fermé » en direct. |
| `open` / `close` | Horaires d'accès, à confirmer avec La Petite Épicerie. |
| `widgets` | Les lignes du widget du héros : pain du jour, casiers, paiement. |
| `products` | Produits : nom, ferme, catégorie, km, stock (`ok`, `low` ou `out`), et `photo` en option. |
| `categoryImages` | L'image par défaut de chaque catégorie. |
| `productsShown` | Nombre de produits affichés avant « Voir toute la sélection ». |

⚠️ Les produits, les fermes et les valeurs du widget sont des **aperçus**, signalés comme tels sur le site.

## Photos

Les images actuelles sont des illustrations provisoires, dans `images/`. Pour mettre tes photos :
- **Héros** : remplace `images/hero-village.svg` dans `index.html` par ta photo, par exemple `images/vitrine.jpg`.
- **Produits** : ajoute `photo: "images/produits/pain.jpg"` au produit dans `js/data.js`.
- **Plan** : remplace `images/plan-village.svg`.

Format conseillé : JPG de 1600 px de large au maximum.

## Mise en ligne

GitHub Pages : Settings → Pages → `main` / `(root)`. Chaque `git push` met le site à jour.
