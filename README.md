# Centralia, site web

Site de Centralia Sàrl (nom provisoire). L'accueil est la vitrine de l'épicerie autonome de Tatroz, ouverte 7j/7, dans le réseau La Petite Épicerie. Les autres pages présentent les services, l'offre pour les communes, les producteurs et l'équipe.

Design « Néo-Terroir Suisse » : grille typographique suisse à filets fins, papier `#F4F1EA`, vert sapin `#1A241B`, rouge signalétique `#D9381E`, vert prairie `#4A6B53`. Polices Space Grotesk, Newsreader et JetBrains Mono. Le site est en HTML, CSS et JavaScript pur, sans rien à installer.

## Modifier les infos sans toucher au design : `js/data.js`

| Réglage | Effet |
|---|---|
| `live: false` | Le bandeau affiche « Ouverture prévue 2027 ». **Passe à `true` à l'ouverture** : le statut Ouvert/Fermé se calcule alors en direct. |
| `open` / `close` | Horaires d'accès (06:00–23:00 pour l'instant, à confirmer avec La Petite Épicerie). |
| `lat`, `lon`, `altitude`, `fridge` | Repères techniques affichés dans le site. |
| `farms` | Les 3 fiches « Les fermes du coin ». |
| `products` | La mercuriale : nom, ferme, catégorie, km, `stock` (`ok`, `low` ou `out`). Les filtres se créent tout seuls à partir des catégories. |

⚠️ La mercuriale et les fermes sont des **exemples**, signalés comme tels sur le site. Remplace-les par les vrais producteurs avant de communiquer largement. Ne publie jamais de code d'accès au magasin sur le site.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Épicerie de Tatroz : héros, comment ça marche, mercuriale, fermes, accès |
| `services.html`, `communes.html`, `producteurs.html`, `a-propos.html`, `contact.html` | Pages Centralia |
| `mentions-legales.html` | **À compléter** (adresse, IDE) une fois la Sàrl inscrite |
| `css/site.css` | Tout le design (couleurs en haut, dans `:root`) |
| `js/main.js` | Heure en direct, statut, filtre de la mercuriale, menu mobile, formulaire |
| `images/hero-etal.svg` | Illustration du héros. Pour une vraie photo, remplace-la dans `index.html` |

## Mise en ligne

GitHub Pages : Settings → Pages → `main` / `(root)`. Chaque `git push` met le site à jour.
