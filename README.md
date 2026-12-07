# Portfolio MKF — Fredy

Portfolio one-page de **Fredy (MKF)**, développeur web & maker à Yaoundé.
Direction visuelle : nuit premium, verre dépoli, lumière ambrée/cyan, typographie éditoriale.

## Démarrer en local

```bash
npm install
npm run dev
```

- Build : `npm run build` → `dist/`
- Prévisualisation du build : `npm run preview`
- Lint : `npm run lint`

## Où modifier quoi

| Besoin | Fichier |
|---|---|
| Textes, projets, services, compétences, contact | `src/content.js` |
| Sections, mise en page, animations | `src/Portfolio.jsx` |
| Couleurs, classes globales, effets | `src/index.css` (variables `:root`) |
| Polices, thème Tailwind | `index.html` + `tailwind.config.js` |
| SEO, Open Graph, données structurées | `index.html` |
| Assets statiques | `public/` |

### Contact

Objet `CONTACT` dans `src/content.js` : laisse `""` pour masquer un lien (ex. LinkedIn).

### Projets privés

`github: ""` affiche « Code sur demande » (ou rien si le projet a un lien `live`).

## Assets à fournir

1. **Photo** : `public/photo.jpg` (portrait 4:5). Sans elle, un panneau monogramme s'affiche.
2. **Captures** dans `public/screenshots/` :
   `az-solution.jpg`, `serre.jpg`, `securite.jpg`, `trieuse.jpg`, `championnat.jpg`,
   `jeu.jpg`, `gestion-notes.jpg`, `bankapp.jpg`, `livraison.jpg`.
   Sans image, une vignette dégradée avec l'icône du projet s'affiche (fallback déjà géré).
3. **Image de partage** : `public/og.png` est déjà généré (1200×630). Remplace-le si tu changes de nom/slogan.

## SEO / partage

- `index.html` contient : description, Open Graph, Twitter Card, JSON-LD `Person`, manifest, theme-color.
- `public/robots.txt` autorise l'indexation.
- Une fois le domaine connu :
  1. ajoute `<link rel="canonical" href="https://ton-domaine.com/" />` ;
  2. remplace `og:image` / `twitter:image` par une URL absolue (`https://ton-domaine.com/og.png`) ;
  3. ajoute `Sitemap: https://ton-domaine.com/sitemap.xml` dans `robots.txt`.

## Mettre en ligne

`dist/` est un site statique. Configs prêtes :

- **Vercel** : importer le repo, `vercel.json` gère build, cache et en-têtes de sécurité.
- **Netlify** : importer le repo, `netlify.toml` fait de même.

```bash
npm run build
# puis déployer le dossier dist/ (ou connecter le repo)
```
