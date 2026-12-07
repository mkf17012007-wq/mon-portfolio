# mon-portfolio — Instructions projet

Portfolio one-page de Fredy (MKF), développeur web & maker à Yaoundé.
Direction visuelle : nuit premium (verre dépoli, halos ambrés/cyan, typo éditoriale).
Tout le contenu est en français.

## Stack

| Couche | Techno |
|---|---|
| UI | React 19 + JSX (pas de TypeScript) |
| Build | Vite 8 |
| Styles | Tailwind CSS 3 + variables CSS + classes composants dans `index.css` |
| Icônes | lucide-react |
| Lint | oxlint (config `.oxlintrc.json`) |
| Tests | aucun |

## Commandes

- Dev : `npm run dev`
- Build : `npm run build` → `dist/`
- Preview : `npm run preview`
- Lint : `npm run lint`

## Structure

- `src/main.jsx` — point d'entrée React, monte `<Portfolio />`
- `src/Portfolio.jsx` — sections et logique d'affichage (Hero, Services, Projects, Skills, Contact, Footer)
- `src/content.js` — toutes les données éditoriales (`CONTACT`, `NAV`, `STATS`, `PROJECTS`, `SERVICES`, `SKILL_GROUPS`, `MARQUEE`)
- `src/index.css` — directives Tailwind, variables `:root`, classes `.glass`, `.card`, `.btn`, `.chip`, animations
- `public/` — assets statiques (`favicon.svg`, `og.png`, `apple-touch-icon.png`, `robots.txt`, `site.webmanifest`, `photo.jpg`, `screenshots/`)
- `index.html` — shell HTML, polices Google, SEO/OG, JSON-LD
- `vercel.json` / `netlify.toml` — configs de déploiement et en-têtes

## Conventions

- **Contenu = données** : modifier `src/content.js`, pas le JSX.
- **Design tokens** : couleurs dans `:root` de `index.css` (`--amber`, `--cyan`, `--ink`, `--text`, `--muted`…), exposées via `var(--…)` / Tailwind arbitraire `[var(--amber)]`.
- **Classes composants** (`glass`, `card`, `chip`, `btn`, `status`, `marquee`…) plutôt que répéter de longues chaînes utilitaires.
- **Typo** : `font-display` (Space Grotesk), `font-sans` (Inter), `font-mono` (JetBrains Mono), `font-serifit` (Instrument Serif italique pour les accents).
- Chaîne vide `""` = lien masqué (`CONTACT.linkedin`, `github` d'un projet).
- Tout mouvement doit respecter `prefers-reduced-motion` (hook `useReducedMotion`, CSS `@media`).
- Un seul fichier de page ; sous-composants locaux non exportés.
- Noms de fichiers/variables en anglais, texte affiché en français.

## Assets attendus

- `public/photo.jpg` — portrait 4:5 (sinon monogramme).
- `public/screenshots/` — `az-solution.jpg`, `serre.jpg`, `securite.jpg`, `trieuse.jpg`,
  `championnat.jpg`, `jeu.jpg`, `gestion-notes.jpg`, `bankapp.jpg`, `livraison.jpg`
  (sinon vignette dégradée + icône ; `onError` déjà géré).
- `public/og.png` — 1200×630, déjà présent.

## Règles

- Vérifier `npm run build` et `npm run lint` après modification.
- Pas de secret en dur ; les coordonnées de contact sont volontairement publiques.
- Accessibilité : `aria-pressed` sur les filtres, focus visible global, lien d'évitement, `alt` sur les images.
- Ne pas réintroduire d'`@import` de police dans le CSS (polices chargées dans `index.html`).
- Déploiement : Vercel ou Netlify via les configs fournies.
