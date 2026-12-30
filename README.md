# Portfolio — Suzanne Deloffre (BUT 3 Informatique)

**Site en ligne : https://suzdeloffre.github.io/portfolio/**

Portfolio one-page au thème **cartes postales vintage / voyage / café**, développé avec **Vite + Vue 3 + Tailwind CSS**, bilingue **FR / EN**.

## Installation et lancement

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` : serveur de développement
- `npm run build` : build statique dans `dist/`
- `npm run preview` : prévisualise le build (adresse `/portfolio/`)
- `npm run check-i18n` : vérifie que `fr.json` et `en.json` ont exactement les mêmes clés
- `npm run sync-projects` : recopie `projects.md` dans `src/content/fr.json` (la version anglaise se met à jour dans `en.json`)

## Mise en ligne

Chaque push sur `main` lance `.github/workflows/deploy.yml`, qui vérifie les traductions, construit le site et le publie sur GitHub Pages.
Les chemins des fichiers publics passent par `$asset()` (défini dans `src/main.js`) pour fonctionner sous `/portfolio/`.

## Structure

- `projects.md` : contenu des projets (source), synchronisé vers `src/content/fr.json`
- `src/content/fr.json`, `src/content/en.json` : tous les textes du site
- `src/components/` : composants Vue par section (`layout/`, `home/`, `about/`, `projects/`, `contact/`)
- `src/styles/main.css` : palette de 10 couleurs, polices auto-hébergées, classes utilitaires
- `public/fonts/` : Playfair Display (titres, nom) et Noto Sans Mono (texte), licence SIL Open Font License
- `public/img/`, `public/svg/` : images du site

## Projets présentés

VerifEtiquette et le module de stock DEDALE (alternance à l'EFS, code interne non publiable), l'analyse de la billetterie PlazaTango, Retrofutur, Farkle, The Suzette Time, ToDoToday et LifeQuest (projets personnels).
Dépôts des projets personnels :

- [The Suzette Time](https://github.com/Suzdeloffre/TheSuzetteTime)
- [Farkle](https://github.com/Suzdeloffre/Farkle) (jouable sur https://farkle-jeu.web.app)
- [Retrofutur](https://github.com/Suzdeloffre/Retrofutur)
- [ToDoToday](https://github.com/Suzdeloffre/ToDoToday)
- [PlazaTango, billetterie](https://github.com/Suzdeloffre/PlazaTango-billetterie)
