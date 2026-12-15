# Centralia, site web

Site vitrine de Centralia Sàrl (nom provisoire) : des épiceries autonomes au cœur des villages suisses, et autour d'elles des services pour les habitants. Le premier point de vente est à Tatroz, en partenariat avec La Petite Épicerie.

Le site est en HTML et CSS pur. Il n'y a rien à installer : il suffit d'ouvrir `index.html` dans un navigateur.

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
| `style.css` | Tout le style. Les couleurs se changent en haut, dans `:root` |
| `script.js` | Menu mobile et formulaire de contact |

## À personnaliser

- **Nom de la société** : cherche et remplace `Centralia` dans tous les fichiers (dans VS Code : Ctrl+Maj+H).
- **E-mail** : cherche et remplace `contact@centralia.ch`.
- **Mentions légales** : adresse et numéro IDE une fois la Sàrl inscrite au registre du commerce.
- **Photos** : ajoute-les dans `assets/img/` (tes propres photos ou des photos libres de droits), puis insère-les avec `<img src="assets/img/nom.jpg" alt="description">`.

## Mise en ligne

Le site est publié avec GitHub Pages : Settings → Pages → Branch `main` / `(root)`.
