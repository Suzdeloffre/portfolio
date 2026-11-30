# Cahier des charges – Portfolio BUT 3 Informatique

Oct 12, 2026 · @suzanne

Ce document définit le site-portfolio de Suzanne Deloffre (BUT 3 Informatique, alternante à l'EFS Bourgogne-Franche-Comté) : un site one-page au thème « scrapbook vintage / voyage / café », animé, gratuit à héberger et fluide.

## 1. Contexte, objectifs et public cible

**Contexte.** Portfolio de dernière année de BUT 3 Informatique (IUT de Belfort), à rendre selon les consignes de l'IUT. Il présente l'évolution des compétences, les projets d'alternance (VerifEtiquette, module de stock DEDALE) et le profil de l'étudiante.

**Objectifs.**

- Répondre aux consignes : esthétique satisfaisante et personnelle, contenu complet (à propos, expériences, compétences, projets, traces, contact, CV).
- Démontrer des compétences techniques par le site lui-même (animations, performance, code propre).
- Rester lisible : les longs textes de projets ne doivent jamais être sacrifiés à la décoration.

**Public cible.** Enseignants évaluateurs (priorité), puis recruteurs et maîtres d'apprentissage pour une future embauche ou poursuite d'études.

**Critères de réussite mesurables.**

- Score Lighthouse ≥ 90 en Performance, Accessibilité, Bonnes pratiques et SEO (sur mobile et desktop).
- Premier affichage utile (LCP) < 2,5 s sur connexion 4G simulée ; animations à 60 images/s sur un ordinateur courant.
- Toutes les informations de la maquette et des documents de contenu accessibles en 3 clics maximum.
- Coût d'hébergement : 0 €.

**Hors périmètre** **: ** Pas de back-office, pas de blog, pas de compte utilisateur.

## 2. Identité visuelle

Trois polices maximum, chacune avec un rôle unique. Les valeurs de couleur ci-dessous sont des **propositions de départ** à ajuster en les échantillonnant sur la maquette Canva (pipette).

### 2.1 Typographie

| Rôle | Police | Usage | Règles |
| --- | --- | --- | --- |
| Titre signature | Lovely May Script (imposée, non modifiable) | Mot « Portfolio » de l'accueil ; titres de section (À propos, Expériences, Projets, Contact) | Jamais pour du texte courant ; taille ≥ 40 px ; une seule ligne |
| Corps de texte | À choisir : Inter (sans-serif)&#32; | Descriptions de projets, cahier « À propos », étiquette « Bienvenue » | 16–18 px, interligne 1,5–1,7, 60–75 caractères par ligne, contraste ≥ 4,5:1 |
| Accent machine à écrire | &#32;Courier Prime | Formulaire Pullman, légendes de polaroïds, billets de train, bouton « Télécharger CV », tampons | Texte court uniquement (< 15 mots) |

Exigence : polices auto-hébergées au format WOFF2, sous-ensemble latin, `font-display: swap`, pas plus de 2 graisses par police. Le nom exact « Lovely May Script » reste à vérifier (je n'ai pas pu confirmer qu'elle existe sous ce nom ; indique-moi l'endroit où tu l'as trouvée pour contrôler sa licence d'usage web). je l'ai trouvé sur canva.

### 2.2 Palette (propositions)

| Rôle | Nom | Valeur indicative | Où |
| --- | --- | --- | --- |
| Fond principal | Crème parchemin | #FBF6E9 | Fond de page, cartes, cahier |
| Fond secondaire | Beige papier ancien | #E9DCC3 | Cartes postales, billets, bandeau de menu |
| Texte principal | Brun encre | #3B2A20 | Tout le corps de texte |
| Accent 1 | Bleu marine délavé | #3F5073 | Titre « Portfolio », liens, boutons secondaires |
| Accent 2 | Rouge brique tampon | #B5483A | Bouton SEND, tampons NEXT/Previous, états actifs |
| Café | Brun café | #6B4A35 | Taches, tasses, fond noir du café |

Contraste à valider à l'outil (WebAIM ou Lighthouse) : brun encre sur crème et sur beige papier doit atteindre au moins 4,5:1 ; le texte sur les illustrations texturées passe sur un aplat semi-opaque.

Le vert des billets doivent être modifié. Je vais trouver d'autres design pour les billet de train; ou changer la couleur.&#32;

### 2.3 Textures et ambiance

- Dentelle en haut de chaque section, papier crème, taches de café, cadres sépia ; ombres douces (y compris sous les cartes) cohérentes (même angle de lumière : haut-gauche).
- Rotations légères des éléments posés (entre −6° et +6°), jamais pour du texte long.

## 3. Structure du site

Site one-page à défilement vertical. Menu : Accueil · À propos · Projets · Contact (la maquette) ; les sections Expériences et Compétences s'ajoutent à la navigation ou se rattachent à « À propos » (à décider, voir questions).

| # | Section | Éléments de la maquette | Contenu à prévoir |
| --- | --- | --- | --- |
| 1 | Accueil | Dentelle + menu, carte postale « Portfolio », médaillon, étiquette « Bienvenue sur le portfolio d'une alternante en BUT informatique », piles de cartes postales | Titre, accroche, nom, formation |
| 2 | À propos | Cahier à spirales, photo « Moi au mariage de ma sœur », cartes postales « Veille informatique », « Télécharger CV », « Soft Skills » | Présentation, alternance à l'EFS, veille (LeMondeInformatique, chaîne YouTube IBM, TechCrunch, Cybergéo), hobbies (violoncelle 10 ans au CRR de Besançon, tango argentin), soft skills |
| 3 | Expériences | Corde à linge avec 5 polaroïds (dates : 2020, 2023-2024, 2024-aujourd'hui…) | Parcours, stages, alternance, photos de vacances |
| 4 | Compétences | Billets de train : « Langages de programmation », « Environnement et framework », autre billet | Hard skills avec niveau (Novice / Moyen / Bon) |
| 5 | Projets | Carrousel de cartes postales, flèches NEXT / Previous, points de pagination, timbres | VerifEtiquette, DEDALE, projets académiques et personnels |
| 6 | Contact | Formulaire Pullman « The Deloffre Organization », tasses de café, pied de page | Formulaire, e-mail, téléphone, GitHub/GitLab |

### 3.1 Contenu de chaque projet (modale)

Carte postale = teaser (titre, dates, technologies, résumé de 2 lignes). Modale = fiche complète : contexte, problématique, solution, technologies, difficultés rencontrées, apprentissages, gestion de projet, critique/autocritique, traces (MCD/MLD, Gantt, workflows, cahier des charges, extrait de code commenté, captures).

A voir si je dois résumer plus les projets et moins en dire. avec moins de screen shots.&#32;

### 3.2 Éléments absents de la maquette à ajouter

- Section Compétences complète (déjà présente sous forme de billets) et ses niveaux. -> il faut faire autant de billet que nécessaire pour chaque catégorie de compétences
- Centres d'intérêt et hobbies dans « À propos ». -> une carte postale pendue en plus pour les hobbies.
- Liens vers GitHub/GitLab et CV (fichier PDF à télécharger). cv a téléchargé est présetn dans le a propos sur une carte postale.&#32;
- Mentions légales et politique de confidentialité en pied de page (nécessaires puisque le formulaire collecte des données personnelles). a rajouter
- Pied de page : « Portfolio Suzanne DELOFFRE - 2026 » (déjà sur la maquette).

## 4. Comportements et animations

Règle générale : chaque animation a un état initial, un déclencheur, un résultat, une durée et un comportement mobile. Les durées sont des valeurs de départ (0,3 à 0,8 s sauf mention). Toute animation respecte `prefers-reduced-motion` : elle est alors remplacée par un simple fondu ou un changement d'état instantané.

| Élément | Déclencheur | Comportement attendu | Mobile / alternative |
| --- | --- | --- | --- |
| Arrivée sur l'accueil | Chargement | Menu en dentelle visible, carte postale « Portfolio », médaillon, étiquette « Bienvenue » et cartes postales empilées affichés | Mêmes éléments, empilés verticalement |
| Défilement initial | Scroll vers le bas | Menu se rétracte vers le haut : seule la dentelle dépasse. Le médaillon rétrécit pour rester posé sur la dentelle. Les cartes postales s'écartent sur les côtés comme si quelqu'un les poussait, révélant le fond à taches de café et la section À propos | Cartes écartées par une animation plus courte (≤ 0,5 s) |
| Menu rétracté | Survol de la dentelle | Le menu se déroule vers le bas (0,3 s) ; il se rétracte à nouveau quand la souris le quitte | Pas de survol : un appui sur la dentelle ou le médaillon (bouton menu) ouvre/ferme le menu, avec `aria-expanded` |
| Navigation | Clic sur Accueil / À propos / Projets / Contact | Défilement doux vers la section ; l'élément du menu correspondant est mis en évidence selon la section visible | Idem |
| Carte postale de l'accueil | Survol (desktop) | Légère rotation et ombre accentuée | Aucun effet, ou animation une fois à l'apparition |
| À propos | Entrée dans la fenêtre | Cahier et polaroïds apparaissent par fondu + légère translation | Réduit à un fondu |
| Expériences | Entrée dans la fenêtre | Polaroïds accrochés avec pinces sur la corde ; léger balancement à l'apparition | Défilement horizontal ou liste verticale |
| Compétences | Entrée dans la fenêtre | Billets de train glissent en place ; niveau (Novice/Moyen/Bon) lisible sans survol | Billets empilés |
| Carrousel de projets | Clic sur NEXT / Previous, flèches clavier, balayage tactile | Une carte postale visible à la fois, défilement latéral ; les points indiquent le nombre total et la position (ex. 2/5) ; le timbre change à chaque carte | Balayage tactile obligatoire |
| Détail d'un projet | Clic sur le tampon « Lire la suite » ou sur la carte | La carte se retourne ou s'agrandit en modale centrée affichant la fiche complète et les traces | Modale plein écran avec bouton de fermeture |
| Fermeture de la modale | Bouton fermer, touche Échap, clic en dehors | Retour à la carte postale ; le focus revient sur le bouton qui l'a ouverte | Idem |
| Formulaire Pullman | Saisie, envoi | Champs en lignes pointillées, texte tapé dans la police machine à écrire ; bouton SEND en tampon rouge ; validation visible (message de succès / erreur) | Champs pleine largeur |
| Tasses de café | Clic ou appui | Zoom sur la tasse choisie jusqu'à une vue de dessus, dans le noir du café s'affichent les coordonnées (e-mail, téléphone, lien GitHub/LinkedIn selon la tasse) ; bouton de retour visible ; un indice indique qu'on peut cliquer (curseur, vapeur, texte manuscrit) | Mêmes zooms ; coordonnées aussi en texte simple sous la tasse |
| Flèche de retour | Clic (en bas de page) | Défilement doux jusqu'au sommet ; elle apparaît après un certain seuil de défilement | Idem |

### 4.1 Consignes d'interaction

- Aucune information essentielle ne dépend uniquement d'un survol, d'un clic sur une illustration ou d'une animation.
- Chaque élément cliquable a un état visible au focus clavier et au survol.
- Le formulaire demande le consentement (Oui/Non) à la conservation des données personnelles pour un an au maximum ; sans « Oui », l'envoi est bloqué.

## 5. Ergonomie, responsive et accessibilité

**Responsive.** Approche mobile d'abord, trois points de rupture indicatifs : < 640 px (mobile), 640–1024 px (tablette), > 1024 px (ordinateur). Aucun défilement horizontal de la page. Zones tactiles ≥ 44 × 44 px.

**Lisibilité.** Le texte long repose toujours sur un fond uni ou semi-opaque, jamais directement sur la texture ou les taches de café. Pas de texte dans les images : tout texte est du vrai texte HTML (pour l'accessibilité et le référencement).

**Accessibilité (viser le niveau AA des WCAG 2.2).**

- Navigation complète au clavier (Tab, Entrée, Échap, flèches pour le carrousel), ordre de tabulation logique.
- Texte alternatif pour chaque image porteuse de sens ; images décoratives avec `alt=""`.
- Libellés explicites sur les champs du formulaire, erreurs annoncées au lecteur d'écran.
- Respect de `prefers-reduced-motion` et du contraste (≥ 4,5:1 pour le texte normal).
- Langue du document déclarée (`lang="fr"`) ; formulaire et libellés en français, à harmoniser avec l'anglais présent sur la maquette (« Name », « FirstName », « Yes/No »).

**Cohérence linguistique (point à trancher).** La maquette mélange français et anglais. Il faut choisir une langue principale, ou prévoir un sélecteur FR/EN (coût supplémentaire important). J'aimerais un sélecteur FR/EN avec des petit drapeaux dans le menu dentelle.&#32;

**Navigateurs ciblés.** Dernières versions de Chrome, Firefox, Safari et Edge, plus iOS Safari et Chrome Android.

## 6. Éléments graphiques à fournir

Règle de format : SVG pour les formes nettes (peu de détails), WebP (avec transparence) pour les illustrations riches en texture. Les illustrations vintage très détaillées (gravures de train, tasses) deviennent lourdes en SVG : à garder en WebP. Chaque élément à animer séparément est exporté dans un fichier à part (calques séparés).

| Élément | Format | Section | Remarque |
| --- | --- | --- | --- |
| Bande de dentelle (haut de chaque section) | SVG, motif répétable | Toutes | Une version à fixer sous le menu |
| Médaillon de navigation (grand et réduit) | SVG ou WebP | Accueil / menu | Photo dans le médaillon à part |
| Étiquette « Bienvenue » | SVG | Accueil | Texte en HTML par-dessus |
| Carte postale « Portfolio » et illustration de la bâtisse | WebP | Accueil | Titre en texte HTML avec Lovely May Script |
| Piles de cartes postales de l'accueil (plusieurs, séparées) | WebP | Accueil | Chacune dans un calque pour l'animation d'écartement |
| Taches de café, anneaux de tasse | WebP | Fonds | Plusieurs variantes, petites et optimisées |
| Cahier à spirales | WebP + SVG pour les spirales | À propos | Zone de texte définie |
| Polaroïds, scotch, pinces à linge, corde | SVG (pinces, corde) ; WebP (photos) | À propos, Expériences | Photos recadrées en 3:4 |
| Billets de train / étiquettes de bagage | WebP | Compétences | Zones de texte HTML au-dessus |
| Cartes postales de projets (recto) | SVG ou WebP | Projets | Zone de texte + zone timbre |
| Timbres (au moins 1 par projet) et tampons | SVG | Projets | Variantes pour le changement de timbre |
| Flèches NEXT / Previous, points de pagination | SVG | Projets | États actif et inactif |
| Fiche Pullman (cadre, lignes, intitulés) | SVG | Contact | Champs de saisie en HTML par-dessus |
| Tampon SEND, cases Oui/Non | SVG | Contact | États normal, survol, focus, envoi réussi |
| Tasses de café (vue latérale + vue de dessus avec café noir) | WebP | Contact | Trois ou quatre tasses ; vue de dessus pour le zoom |
| Flèche de retour en haut | SVG | Pied de page |  |
| Icônes de contact (e-mail, téléphone, GitHub) | SVG | Contact | Cohérentes avec le style |

**Contraintes de poids (à valider).** Chaque image ≤ 200 Ko si possible ; poids total de la page au chargement initial < 1,5 Mo ; images sous la ligne de flottaison chargées en différé (`loading="lazy"`) ; nettoyage des SVG avec SVGO.

## 7. Exigences techniques

**Hébergement gratuit.** Candidats : GitHub Pages, Netlify (offre gratuite), Vercel (offre gratuite), Cloudflare Pages. Offres, quotas et conditions changent : à vérifier sur leur site avant de choisir. Exigence : déploiement automatique à chaque envoi de code sur le dépôt Git, HTTPS actif, nom de domaine gratuit fourni par l'hébergeur acceptable.

**Formulaire sans serveur à gérer.** Comme un site statique n'a pas de serveur, l'envoi nécessite un service tiers gratuit (par exemple Formspree, Netlify Forms, Web3Forms, EmailJS) ou une fonction serverless. À choisir en tenant compte de la limite d'envois gratuits et du lieu de stockage des données (RGPD). Protection anti-spam obligatoire (champ piège ou captcha léger).

**RGPD du formulaire.** Mentionner : qui collecte les données, finalité, durée (1 an maximum, comme sur la maquette), droit d'accès et de suppression, contact. Case de consentement obligatoire.

**Performance (objectifs).**

- Lighthouse ≥ 90 sur les quatre catégories ; LCP < 2,5 s ; CLS < 0,1 ; INP < 200 ms.
- Animations limitées aux propriétés `transform` et `opacity` (accélérées par le GPU) ; pas d'animation de `width`, `height`, `top`, `left`.
- Images en WebP (voire AVIF), tailles adaptées (`srcset`), dimensions déclarées pour éviter les décalages de mise en page.
- Chargement différé des images et des scripts d'animation lourds ; code JavaScript minifié et découpé.
- Polices auto-hébergées, préchargées (uniquement Lovely May Script et la police de corps).

**Tests et recette.**

| Test | Outil | Seuil d'acceptation |
| --- | --- | --- |
| Performance, accessibilité, SEO | Lighthouse (Chrome) | ≥ 90 mobile et desktop |
| Mesures réelles | PageSpeed Insights, WebPageTest | LCP, CLS, INP dans les seuils |
| Fluidité des animations | Onglet Performance de Chrome DevTools | Pas de saccade durable ; \~60 images/s |
| Accessibilité | axe DevTools, test au clavier, lecteur d'écran (NVDA ou VoiceOver) | Aucune erreur critique |
| Navigateurs et appareils | Chrome, Firefox, Safari, Edge ; iPhone et Android | Rendu et animations corrects |
| Réseau lent | Throttling « 4G lente » de DevTools | Contenu utilisable en moins de 5 s |
| Formulaire | Tests manuels (cas valide, invalide, consentement refusé, spam) | Comportement conforme à la section 4 |

**Qualité du code.** Dépôt Git propre (commits explicites, README), code commenté là où nécessaire, ESLint/Prettier, structure de dossiers lisible, aucun secret dans le dépôt.

## 8. Questions ouvertes (à remplir)

Ces choix déterminent l'architecture. Réponds directement sous chaque question ; « je ne sais pas » est une réponse valable, et je te donnerai alors les avantages et inconvénients de chaque option.

### Technologies et architecture

- [ ] **Framework.** Vue.js (ton projet semble déjà utiliser des fichiers .vue) avec Vite, ou HTML/CSS/JS sans framework, ou autre (React, Svelte, Astro) ?
- [ ] je connais déjà vite et vuejs. mais je ne suis pas fermée à utiliser react ou autre.
- [ ] **Rendu.** Site 100 % statique (le plus simple pour l'hébergement gratuit) ou besoin d'un rendu côté serveur ?
- [ ] statique
- [ ] **Animations.** CSS pur, GSAP (le zoom des tasses et la scrolltrigger en bénéficient beaucoup), ou autre bibliothèque (Motion One, Lenis pour le défilement doux) ?
- [ ] je n'y connais rien donc pourquoi pas les utiliser pour plus de facilité et de lisibilité dans le code.
- [ ] **Style.** CSS écrit à la main, SCSS, Tailwind, ou CSS modules/scoped de Vue ?
- [ ] si c'est plus simple de faire à la main de css car il y a beaucoup de chose assez précises. il faut le faire à la main. amsi si on peut y arriver avec tailwind alors autant utiliser un framework
- [ ] **TypeScript ou JavaScript ?**
- [ ] javascript
- [ ] **Organisation du contenu.** Textes des projets dans des fichiers Markdown/JSON séparés (facile à modifier) ou directement dans les composants ?
- [ ] fichier json
- [ ] **Images.** Outil préféré pour exporter (Canva, Figma, Illustrator, Inkscape) ? Possibilité de recevoir les éléments en calques séparés ?
- [ ] canva

### Hébergement, outils et suivi

- [ ] As-tu un compte GitHub (ou GitLab) ? Souhaites-tu un déploiement automatique ?
- [ ] oui github pourquoi pas un déploiement automatique
- [ ] Préférence d'hébergeur gratuit : GitHub Pages, Netlify, Vercel, Cloudflare Pages ?
- [ ] je connais déjà github mais cela dépend du besoin du formulaire
- [ ] Veux-tu ton propre nom de domaine (payant, environ quelques euros par an) ou une adresse gratuite de l'hébergeur ?
- [ ] gratuite
- [ ] Service d'envoi du formulaire : Formspree, Netlify Forms, EmailJS, autre ?
- [ ] je n'en connais aucun. donc le plus simple d'utilisation.
- [ ] Analyse de fréquentation souhaitée (Plausible, Umami, aucune) ? Cela change les obligations RGPD.
- [ ] non

### Contenu et design

- [ ] Langue du site : français uniquement, anglais uniquement, ou bilingue ?
- [ ] bilingue
- [ ] Les sections Expériences et Compétences : dans le menu principal ou rattachées à « À propos » ?
- [ ] on a à la suite a propos, expérience, compétences qui font parti de a propos
- [ ] Les tasses de café : combien (3 ou 4) et quelle coordonnée sur chacune (e-mail, téléphone, GitHub, LinkedIn) ?
- [ ] 4 : une tasse par coordonnée : e-mail, téléphone, github, linkedin
- [ ] Police de corps : Inter ou Merriweather ? Police d'accent : Special Elite ou Courier Prime ?
- [ ] inter, courier prime
- [ ] Tes projets de traces (MCD/MLD, Gantt, code commenté) : PDF téléchargeables ou images intégrées dans les modales ?
- [ ] intégrées
- [ ] Données sensibles : peut-on citer le nom des collègues (ex. Laurent Sanseigne, David Bensoussan) et des détails internes à l'EFS sur un site public ? À vérifier auprès de ton maître d'apprentissage.
- [ ] je dois vérifier chaque info une à une. mais je ne pense pas citer des nom de collègue, ni mettre l'organigramme ni autre... de toute façon ce n'est pas adapter à un portfolio pour une recherche d'emplois.

### Contraintes personnelles

- [ ] Date limite de rendu ?
- [ ] 12 decembre mais a faire vérifier par ma prof avant durant la semaine du 25 novmebre
- [ ] Niveau à l'aise avec Git, Vue, CSS animations (pour adapter le découpage des prompts) ? plutôt à l'aise avec git, moyen avec vue, bonne maitrise en css. vue en soit ça fait un moment que je n'ai pas mis le nez dedans, mais ça va revenir vite.
- [ ] Veux-tu que l'IA génère tout le code, ou que tu en écrives une partie pour pouvoir l'expliquer à l'oral ? pas besoin d'expliquer à l'oral. ils ne regarderons pas le code, mais je veux du code qui ressemble à un humain, avec des commentaire en anglais mais claire pour que si je veuille modifier quelque chose, que je puisse y comrpendre quelque chose
- [ ]

## 9. Décisions retenues (12 octobre 2026)

Synthèse de tes réponses de la section 8. Cette section prévaut sur les propositions des sections précédentes en cas de contradiction.

| Sujet | Décision | Statut |
| --- | --- | --- |
| Framework | Vite + Vue (JavaScript) | Décidé |
| Rendu | Site 100 % statique | Décidé |
| Animations | GSAP (à vérifier : licence et poids du paquet) | Décidé |
| Style | Tailwind pour la structure, CSS écrit à la main pour les effets précis | Décidé |
| Contenu | Fichiers JSON séparés, un par langue | Décidé |
| Langues | Français et anglais, sélecteur à drapeaux dans la dentelle du menu | Décidé |
| Polices | Lovely May Script (titre), Inter (corps), Courier Prime (accent) | Licence du titre à vérifier |
| Hébergement | Dépôt GitHub + déploiement automatique, adresse gratuite | Hébergeur à choisir |
| Formulaire | Service tiers gratuit, le plus simple d'utilisation | Service à choisir |
| Statistiques de visite | Aucune | Décidé |
| Tasses de café | 4 : e-mail, téléphone, GitHub, LinkedIn | Décidé |
| Traces de projets | Images intégrées dans les modales | Décidé |
| Données internes EFS | Aucun nom de collègue, pas d'organigramme ; chaque information vérifiée une à une | Décidé |
| Code | Lisible, style humain, commentaires en anglais clairs | Décidé |
| Échéances | Version relisible par la professeure : semaine du 25 novembre ; rendu final : 12 décembre | Décidé |

### 9.1 Changements issus de tes commentaires

- **Compétences :** autant de billets de train que de catégories de compétences ; la couleur verte est à changer ou le design des billets à remplacer.
- **Hobbies :** une carte postale supplémentaire, pendue, dans « À propos ».
- **CV :** carte postale « Télécharger CV » dans « À propos ».
- **Mentions légales et confidentialité :** à ajouter en pied de page.
- **Navigation :** Expériences et Compétences font partie de « À propos » ; le menu garde Accueil · À propos · Projets · Contact.
- **Textes de projets :** à résumer davantage, avec moins de captures d'écran.

### 9.2 Risques et réponse proposée

| Risque | Conséquence | Réponse |
| --- | --- | --- |
| Délai court (6 semaines avant relecture) | Version incomplète à la relecture | Livrer d'abord une version fonctionnelle sans animation complexe |
| Bilingue + animations lourdes | Charge de travail et de tests doublée | Textes en JSON dès le départ ; animations complexes (tasses) en dernier |
| Licence de la police du titre | Obligation de retirer ou remplacer | Export SVG du mot « Portfolio » comme solution de repli |
| Fond texturé + textes longs | Lisibilité faible | Aplats semi-opaques sous les textes |

## 10. Architecture logicielle proposée

Site à page unique : pas de routeur nécessaire, la navigation se fait par ancres et défilement. Les textes ne sont jamais écrits dans les composants : ils viennent des fichiers JSON de langue.

### 10.1 Arborescence

```text
portfolio/
├─ index.html
├─ vite.config.js
├─ package.json
├─ README.md
├─ public/
│  ├─ cv/cv-fr.pdf, cv-en.pdf
│  └─ fonts/ (WOFF2 auto-hébergées)
└─ src/
   ├─ main.js
   ├─ App.vue
   ├─ assets/
   │  ├─ svg/ (dentelle, médaillon, timbres, flèches...)
   │  └─ img/ (WebP : cartes, taches, tasses, photos)
   ├─ content/
   │  ├─ fr.json
   │  └─ en.json
   ├─ styles/ (main.css : polices, variables de couleur)
   ├─ composables/ (useScrollMenu.js, useReducedMotion.js, useModal.js)
   ├─ animations/ (gsap : menu, cartes, tasses, carrousel)
   └─ components/
      ├─ layout/ (NavLace.vue, LanguageSwitch.vue, Footer.vue, BackToTop.vue)
      ├─ home/ (Hero.vue, WelcomeLabel.vue, PostcardStack.vue)
      ├─ about/ (Notebook.vue, Experiences.vue, SkillTickets.vue, Hobbies.vue)
      ├─ projects/ (ProjectCarousel.vue, ProjectPostcard.vue, ProjectModal.vue)
      └─ contact/ (PullmanForm.vue, CoffeeCups.vue)
```

### 10.2 Composants et responsabilités

| Composant | Rôle | Données |
| --- | --- | --- |
| NavLace | Menu en dentelle, rétractation au défilement, ouverture au survol (desktop) ou au toucher (mobile) | Libellés du menu (JSON) |
| LanguageSwitch | Bascule FR/EN avec drapeaux, mémorise le choix (stockage local) ; langue de départ = celle du navigateur | Langue courante |
| Hero | Accueil : carte postale, médaillon, étiquette, cartes empilées qui s'écartent au défilement | Textes d'accueil |
| Notebook | Cahier « À propos » et photo | Texte de présentation, veille |
| Experiences | Corde à linge et polaroïds | Liste d'expériences (dates, titre, texte, photo) |
| SkillTickets | Un billet de train par catégorie | Catégories, compétences, niveau |
| Hobbies | Carte postale pendue | Textes et photos |
| ProjectCarousel | Carrousel, flèches, points, compteur, changement de timbre | Liste de projets |
| ProjectModal | Fiche complète, images, focus piégé, fermeture à Échap | Projet sélectionné |
| PullmanForm | Formulaire, validation, consentement, envoi | Libellés, URL du service d'envoi |
| CoffeeCups | 4 tasses cliquables, zoom, affichage des coordonnées | Coordonnées |
| BackToTop | Flèche de retour en haut | Aucune |

### 10.3 Structure du JSON bilingue (extrait)

```json
{
  "nav": { "home": "Accueil", "about": "À propos", "projects": "Projets", "contact": "Contact" },
  "projects": [
    {
      "id": "verifetiquette",
      "title": "VerifEtiquette",
      "dates": "Sept. 2025 – Avr. 2026",
      "tech": ["PowerShell", "WinForms", "ZPL"],
      "summary": "…",
      "details": { "context": "…", "problem": "…", "solution": "…", "difficulties": "…", "critique": "…" },
      "traces": [{ "src": "gantt.webp", "alt": "…" }]
    }
  ]
}
```

Les deux fichiers fr.json et en.json ont exactement les mêmes clés ; un script de vérification (lancé avant chaque déploiement) signale toute clé manquante.

### 10.4 Choix techniques à valider

- **Traduction :** bibliothèque vue-i18n (standard pour Vue), ou petit système maison basé sur les JSON.
- **Défilement lié aux animations :** plugin ScrollTrigger de GSAP ; défilement doux : natif en CSS (`scroll-behavior: smooth`) pour limiter le poids.
- **Tailwind :** version et intégration à Vite à vérifier dans la documentation officielle au moment de l'installation.
- **Déploiement :** GitHub Actions vers GitHub Pages, ou connexion directe à Netlify/Cloudflare Pages ; réglé quand l'hébergeur du formulaire sera choisi.

## 11. Prompts par étapes pour l'IA

Principe : un prompt par étape, on vérifie le résultat dans le navigateur avant de passer à la suivante, et on enregistre l'étape dans Git (un commit par étape). Les étapes 1 à 7 forment la version relisible pour la semaine du 25 novembre ; les étapes 8 à 11 ajoutent les animations complexes et la finition.

### 11.0 Prompt d'ouverture (à coller au début de chaque nouvelle conversation)

```text
Contexte : je construis mon portfolio de BUT 3 Informatique. Stack : Vite + Vue 3 (JavaScript, pas de TypeScript), Tailwind pour la mise en page, CSS écrit à la main pour les effets précis, GSAP pour les animations, site statique, contenu dans des fichiers JSON (fr.json, en.json). Site bilingue FR/EN.
Charte : polices Lovely May Script (titres), Inter (corps), Courier Prime (accent). Couleurs : [coller la palette finale de la section 2.2].
Règles de code : code lisible, style humain, commentaires en anglais courts et clairs, noms explicites, composants petits, aucun texte écrit en dur dans les composants (tout vient du JSON). Respecter prefers-reduced-motion. Animer uniquement transform et opacity. Accessibilité WCAG 2.2 AA : navigation clavier, alt, aria, contraste.
Réponds par les fichiers complets, explique en 3 lignes ce que tu as fait, puis liste ce que je dois vérifier dans le navigateur.
```

### 11.1 Étapes

| # | Étape | Livrable à vérifier |
| --- | --- | --- |
| 1 | Initialisation du projet et charte | Page vide qui affiche les 3 polices et les couleurs |
| 2 | Contenu JSON et traduction | Bascule FR/EN fonctionnelle sur un texte de test |
| 3 | Menu dentelle et navigation | Menu qui se rétracte, se déroule, défile vers les ancres |
| 4 | Accueil | Carte postale, médaillon, étiquette en place (sans animation) |
| 5 | À propos, expériences, compétences, hobbies | Toutes les sections lisibles, textes en JSON |
| 6 | Projets : carrousel et modale | Navigation, compteur, modale accessible |
| 7 | Contact : formulaire Pullman | Envoi réel testé, validation, consentement |
| 8 | Animations de l'accueil et du défilement | Écartement des cartes, menu rétracté, apparitions |
| 9 | Tasses de café | Zoom, coordonnées, retour, indice de clic |
| 10 | Optimisation et tests | Lighthouse ≥ 90, rapport de tests |
| 11 | Déploiement et finitions | Site en ligne, mentions légales, README |

### 11.2 Prompts

**Étape 1 – Initialisation**

```text
Initialise un projet Vite + Vue 3 (JavaScript) avec Tailwind. Crée la structure de dossiers suivante : [coller l'arborescence 10.1]. Déclare les polices en @font-face (WOFF2 auto-hébergées, font-display: swap) et les couleurs en variables CSS. Configure Tailwind pour utiliser ces variables. Crée une page de test qui affiche un titre en Lovely May Script, un paragraphe en Inter et une étiquette en Courier Prime. Ajoute un fichier README avec les commandes d'installation et de lancement.
```

**Étape 2 – Contenu et traduction**

```text
Mets en place la traduction avec [vue-i18n | un système simple basé sur les JSON]. Crée fr.json et en.json avec les mêmes clés pour : menu, accueil, à propos (présentation, veille, hobbies), expériences, compétences par catégorie, projets (voir structure 10.3), formulaire, pied de page. Ajoute un composable ou un composant LanguageSwitch (drapeaux FR/EN en SVG, choix mémorisé en stockage local, langue initiale = celle du navigateur, attribut lang du document mis à jour). Ajoute un script npm qui compare les clés des deux fichiers et échoue si une clé manque.
```

**Étape 3 – Menu dentelle**

```text
Crée NavLace.vue : une bande de dentelle SVG fixée en haut de l'écran, contenant les liens Accueil, À propos, Projets, Contact et le sélecteur de langue. Comportement : au chargement, menu entièrement visible ; après 80 px de défilement, il se rétracte vers le haut et seule la dentelle dépasse ; au survol de la dentelle (écrans avec souris), il se déroule en 0,3 s ; sur écran tactile, un appui sur la dentelle ou le médaillon ouvre ou ferme le menu (aria-expanded, fermeture avec Échap). Le lien correspondant à la section visible est mis en évidence. Défilement doux vers les ancres. Avec prefers-reduced-motion, pas de transition.
```

**Étape 4 – Accueil**

```text
Crée Hero.vue : fond crème avec taches de café, carte postale « Portfolio » (titre en texte HTML), médaillon, étiquette « Bienvenue » et plusieurs cartes postales empilées avec légères rotations. Chaque carte postale est un élément séparé (nécessaire pour l'animation de l'étape 8). Version mobile : éléments empilés, sans débordement horizontal. Les images utilisent des dimensions déclarées et loading="lazy" sauf l'image principale.
```

**Étape 5 – À propos**

```text
Crée Notebook.vue (cahier à spirales avec texte et photo), Experiences.vue (corde à linge, polaroïds, pinces, dates), SkillTickets.vue (un billet par catégorie de compétences, niveau Novice/Moyen/Bon en texte lisible, nombre de billets variable selon le JSON) et Hobbies.vue (carte postale pendue). Tout le contenu vient du JSON. Garantis un fond semi-opaque sous les textes. Sur mobile, les polaroïds passent en défilement horizontal ou en liste.
```

**Étape 6 – Projets**

```text
Crée ProjectCarousel.vue : une carte postale visible à la fois, boutons NEXT et Previous, flèches clavier, balayage tactile, points de pagination et compteur (ex. 2 / 5), changement de timbre à chaque carte. Crée ProjectModal.vue : au clic sur le tampon « Lire la suite », la fiche complète s'ouvre (contexte, problème, solution, technologies, difficultés, apprentissages, critique, images dans une galerie). Accessibilité : role="dialog", aria-modal, focus piégé, fermeture avec Échap, clic extérieur et bouton, retour du focus sur le bouton d'ouverture, blocage du défilement de la page.
```

**Étape 7 – Formulaire Pullman**

```text
Crée PullmanForm.vue d'après la maquette : champs Nom, Prénom, E-mail, Téléphone, Message en lignes pointillées (police Courier Prime), consentement Oui/Non (bloquant si ≠ Oui), bouton SEND en tampon rouge. Chaque champ a une étiquette associée et un message d'erreur annoncé aux lecteurs d'écran. Ajoute un champ piège anti-spam masqué. Envoie les données par fetch vers [URL du service choisi] et affiche un message de succès ou d'erreur. Aucune clé secrète dans le code. Fournis aussi la liste des tests manuels à effectuer.
```

**Étape 8 – Animations de l'accueil et du défilement**

```text
Avec GSAP et ScrollTrigger, anime : (1) l'écartement des cartes postales de l'accueil comme si quelqu'un faisait de la place, révélant le fond ; (2) la réduction du médaillon qui vient se poser sur la dentelle ; (3) l'apparition des sections (fondu + translation). Utilise uniquement transform et opacity. Place le code dans src/animations/. Version mobile plus courte. Désactive ou simplifie tout avec prefers-reduced-motion. Nettoie les animations au démontage des composants.
```

**Étape 9 – Tasses de café**

```text
Crée CoffeeCups.vue avec 4 tasses (e-mail, téléphone, GitHub, LinkedIn). Au clic ou à l'appui (et à la touche Entrée), la tasse choisie grossit et passe à une vue de dessus : le café noir affiche la coordonnée correspondante, avec un lien ou un bouton Copier. Un bouton de retour et la touche Échap referment. Ajoute un indice de clic (curseur, légère vapeur, texte manuscrit). Les coordonnées restent aussi disponibles en texte accessible sous les tasses.
```

**Étape 10 – Optimisation et tests**

```text
Audite le projet : poids des images, format WebP, srcset, chargement différé, polices préchargées, découpage du JavaScript, minification, CLS dû aux images sans dimensions. Propose des corrections concrètes, fichier par fichier. Donne la procédure pour mesurer avec Lighthouse, PageSpeed Insights et l'onglet Performance de DevTools, avec les seuils : Lighthouse ≥ 90, LCP < 2,5 s, CLS < 0,1, INP < 200 ms. Rédige un tableau de recette à remplir (test, outil, résultat, statut).
```

**Étape 11 – Déploiement**

```text
Configure le déploiement automatique vers [GitHub Pages | Netlify | Cloudflare Pages] depuis mon dépôt GitHub (avec le bon chemin de base dans vite.config.js si nécessaire). Ajoute les pages de mentions légales et de confidentialité (collecte du formulaire, finalité, durée maximale d'un an, droits d'accès et de suppression, contact) en français et en anglais, à faire relire. Complète le README (installation, structure, ajouter un projet dans le JSON, déploiement).
```

### 11.3 Règle de travail avec l'IA

- Une étape par conversation, avec le prompt d'ouverture, pour éviter que le contexte se perde.
- Après chaque étape : lancer le site, tester sur mobile et au clavier, puis commit Git.
- En cas de bug : coller le message d'erreur exact et le fichier concerné, pas une description vague.
- Vérifier toute information factuelle générée (texte juridique, détails de projets) avant de la publier.
