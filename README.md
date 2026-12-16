# Centralia, site web

Site vitrine de Centralia Sàrl (nom provisoire) : des épiceries autonomes au cœur des villages suisses, et autour d'elles des services pour les habitants. Le premier point de vente est à Tatroz, en partenariat avec La Petite Épicerie.

Le site est en HTML et CSS pur. Il n'y a rien à installer : il suffit d'ouvrir `index.html` dans un navigateur.

Le design est basé sur le template gratuit **Booth** de [StyleShout](https://www.styleshout.com/). Sa licence oblige à garder le lien « Design : StyleShout » dans le pied de page, sauf si on paie 10 USD pour pouvoir le retirer.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | Accueil |
| `epicerie.html` | Épicerie de Tatroz (partenariat La Petite Épicerie) |
| `services.html` | Services du village (statut : socle, en préparation, à l'étude) |
| `communes.html` | Offre pour les communes |
| `producteurs.html` | Devenir producteur partenaire |
| `a-propos.html` | Max et Gabriel, valeurs |
| `contact.html` | Formulaire : ouvre la messagerie avec le message prêt à envoyer |
| `mentions-legales.html` | Mentions légales et confidentialité (LPD), **à compléter** |
| `404.html` | Page d'erreur |
| `css/styles.css` | Style du template Booth (à ne pas modifier) |
| `css/centralia.css` | Adaptations Centralia : couleurs (en haut, dans `:root`), héros, cartes, statuts |
| `js/main.js` | Préchargement, en-tête, menu mobile, retour en haut, formulaire |
| `images/hero-village.svg` | Illustration du village dans le héros |

## À personnaliser

- **Nom de la société** : cherche et remplace `Centralia` dans tous les fichiers (dans VS Code : Ctrl+Maj+H).
- **E-mail** : cherche et remplace `contact@centralia.ch`.
- **Mentions légales** : adresse et numéro IDE une fois la Sàrl inscrite au registre du commerce.
- **Image du héros** : pour mettre une vraie photo, remplace `hero-village.svg` dans `css/centralia.css` (règle `.s-intro__bg`) par ta photo, par exemple `../images/village.jpg`.
- **Photos** : ajoute-les dans `images/` (tes propres photos ou des photos libres de droits), puis insère-les avec `<img src="images/nom.jpg" alt="description">`.

## Mise en ligne

Le site est publié avec GitHub Pages : Settings → Pages → Branch `main` / `(root)`.
