# Portfolio — Suzanne Deloffre (BUT 3 Informatique)

**Site en ligne : https://suzdeloffre.github.io/portfolio-BUT3/**

Portfolio one-page au thème **cartes postales vintage / voyage / café**, développé avec **Vite + Vue 3 + Tailwind CSS**, bilingue **FR / EN**.

## Installation et lancement

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` : serveur de développement
- `npm run build` : build statique dans `dist/`
- `npm run preview` : prévisualise le build (adresse `/portfolio-BUT3/`)
- `npm run check-i18n` : vérifie que `fr.json` et `en.json` ont exactement les mêmes clés
- `npm run sync-projects` : recopie `projects.md` dans `src/content/fr.json` (la version anglaise se met à jour dans `en.json`)

## Mise en ligne

Chaque push sur `main` lance `.github/workflows/deploy.yml`, qui vérifie les traductions, construit le site et le publie sur GitHub Pages.
Les chemins des fichiers publics passent par `$asset()` (défini dans `src/main.js`) pour fonctionner sous `/portfolio-BUT3/`.

## Structure

- `projects.md` : contenu des projets (source), synchronisé vers `src/content/fr.json`
- `src/content/fr.json`, `src/content/en.json` : tous les textes du site
- `src/components/` : composants Vue par section (`layout/`, `home/`, `about/`, `projects/`, `contact/`)
- `src/styles/main.css` : palette de 10 couleurs, polices auto-hébergées, classes utilitaires
- `public/fonts/` : Playfair Display (titres, nom) et Noto Sans Mono (texte), licence SIL Open Font License
- `public/img/`, `public/svg/` : images du site

## Projets présentés

Les projets personnels ont leur dépôt :
[PlazaTango-billetterie](https://github.com/Suzdeloffre/PlazaTango-billetterie) ·
[Retrofutur](https://github.com/Suzdeloffre/Retrofutur) ·
[Farkle](https://github.com/Suzdeloffre/Farkle) ·
[LifeQuest-ERP](https://github.com/Suzdeloffre/LifeQuest-ERP).

Les projets réalisés en alternance à l'EFS (VerifEtiquette, module de stock DEDALE) sont du code interne : ils n'ont volontairement pas de dépôt public.
