# projects.md : contenu des projets pour le portfolio

Source : document « Contenu du portfolio – Suzanne Deloffre », version du 28 novembre 2026.
Ce fichier sert à générer `projects.json` (modèle : id, annee, titre, image, description, competences, technologies, dateDebut, dateFin, lien).
Champs ajoutés par rapport au modèle : `titreCourt` (titre affiché sur la carte postale, le titre complet reste dans la fenêtre de détail), `groupe`, `statut`, `resume`, `contexte`, `objectifs`, `fonctionnalites`, `defis`, `role`, `evolutions`, `traces`.
Une valeur vide (`""` ou `[]`) signifie que l'élément n'existe pas et n'est pas affiché (ex. pas de captures pour PlazaTango). `lien` : dépôt GitHub du projet, à remplir seulement quand le dépôt contient le code (PlazaTango-billetterie : pas de lien tant que les données ne peuvent pas être publiées). Les projets de l'EFS n'en ont volontairement pas (code interne non publiable). Langue de ce fichier : français ; la version anglaise se fait ensuite à partir de celui-ci.

Règles de conversion :
- Un bloc `## projet: ...` = un objet du tableau JSON, dans l'ordre du fichier.
- `competences` et `technologies` sont des listes de textes courts.
- `defis` est une liste d'objets `{ "probleme": ..., "solution": ... }`.
- `traces` est une liste d'objets `{ "src": ..., "alt": ... }`. Les chemins d'image sont à adapter à ton dossier.
- `carrousel` (facultatif) : `oui` pour les projets montrés dans le carrousel (4 au plus) ; les autres restent visibles avec « Voir tous les projets ».
- `timbre` (facultatif) : nom d'un fichier de `public/img/` sans extension (ex. `timbre5`). Sans ce champ, les timbres sont attribués à tour de rôle.
- Les textes sont à garder tels quels (sans ajouter de chiffre ni de fait).

À vérifier avant publication : accord de l'EFS pour les traces des projets d'alternance (workflow, wiki, schéma de base, dictionnaire de données) et accord de l'association PlazaTango pour publier ses chiffres.

---

## projet: verifetiquette

- id: 1
- carrousel: oui
- groupe: alternance
- statut: terminé
- annee: 2025-2026
- titre: VerifEtiquette : sécuriser la préparation d'échantillons à la biothèque de Dijon
- titreCourt: VerifEtiquette
- image: /images/projets/verifetiquette.webp
- dateDebut: Sept. 2025
- dateFin: Avr. 2026
- lien: ""
- competences: ["Analyse du besoin", "Modélisation de processus", "Développement d'interface", "Tests de recette", "Documentation technique"]
- technologies: ["PowerShell", ".NET WinForms", "ZPL", "Expressions régulières", "Fichier .ini"]

### description

Programme qui impose le bon ordre des gestes lors de la préparation d'échantillons sanguins à la biothèque de l'EFS à Dijon, et bloque toute erreur d'étiquette de façon visible.

### resume

À la biothèque de l'EFS à Dijon, des techniciens préparent des échantillons sanguins (des « paillettes ») pour des laboratoires de recherche. Une erreur d'étiquette rend l'échantillon inutilisable. J'ai créé un programme qui impose le bon ordre des gestes et bloque toute erreur visible.

### contexte

Projet d'alternance à l'Établissement français du sang, de septembre 2025 à avril 2026, réalisé seule avec les équipes de la biothèque (environ dix utilisateurs, quelques opérations par mois). Déployé en mars 2026 ; la recette s'est terminée en avril 2026.

### objectifs

- Remplacer un fonctionnement sans processus défini : chaque technicien travaillait dans l'ordre qu'il voulait, parfois en transvasant les paillettes avant d'imprimer l'étiquette du tube.
- Éviter les étiquettes erronées ou oubliées et les paillettes qui ne correspondent pas, qui rendaient des échantillons inutilisables. Je n'ai pas de chiffre sur les pertes avant l'outil.

### fonctionnalites

- Impose un ordre : lecture du formulaire de demande, impression de l'étiquette, étiquette collée sur le tube avant le transvasement, scan de chaque paillette l'une après l'autre.
- Bloque en cas d'erreur, avec un signal visible, sans perdre l'opération en cours.
- Vérifie le visa du technicien autorisé.
- Garde une trace horodatée de chaque opération dans un fichier.
- Paramètres modifiables sans toucher au code, dans un fichier .ini : imprimante, dossier des traces, liste des visas.

### defis

- probleme: Un processus qui n'avait jamais été écrit, notamment sur le moment où coller l'étiquette.
  solution: Un workflow dessiné dès la première réunion, validé avec la biothèque et mis à jour à chaque échange.
- probleme: Un besoin qui a grandi : vérification des codes-barres, puis fichiers de traces, puis vérification des visas des techniciens.
  solution: Une architecture modulaire qui a permis d'ajouter chaque besoin sans tout reprendre.
- probleme: L'impression en ZPL : mon poste n'avait pas les bons pilotes d'imprimante.
  solution: À Dijon, l'imprimante Zebra est installée en « Generic / Text Only » ; le fichier ZPL lui est envoyé comme texte et elle le convertit.
- probleme: La douchette : la touche envoyée en fin de scan n'était pas la même à Besançon et à la biothèque, et Échap déclenchait le bouton « retour ».
  solution: Problème observé sur place, comportement reproduit avec une douchette de test, puis événement MouseClick à la place de Click. Correctif déployé le jour même.
- probleme: Deux bugs de la recette : un tiret dans la clé du code-barres faussait la validation ; un message d'erreur effacé trop tôt faisait croire à une erreur sur un champ vide.
  solution: Corrigés en reprenant le tableau de recette (ordre de validation, ordre d'initialisation de deux variables).

### role

Seule développeuse : recueil du besoin avec les utilisateurs, workflow, développement, tests de recette, déploiement par prise en main à distance du poste concerné, documentation publiée sur le wiki national de l'EFS pour que le support puisse intervenir sans moi.

### evolutions

Une fenêtre unique à contenu dynamique plutôt que plusieurs fenêtres successives : elle alourdirait moins le code et serait plus facile à maintenir. J'ai déjà factorisé les éléments répétés (bouton Annuler, titres) dans des fonctions utilitaires.

### traces

- src: /images/traces/verifetiquette-workflow.webp
  alt: Workflow du processus de décantation, validé avec la biothèque.
- src: /images/traces/verifetiquette-scan.webp
  alt: Gestionnaire de scan : validation du format, comparaison au code de référence, erreur signalée sans fermer le formulaire.
- src: /images/traces/verifetiquette-recette.webp
  alt: Extrait du cahier de recette : un visa non autorisé est refusé avec un message d'erreur.
- src: /images/traces/verifetiquette-wiki-depannage.webp
  alt: Fiche du wiki national : dysfonctionnements possibles et vérifications à effectuer.

---

## projet: dedale-stock

- id: 2
- carrousel: oui
- groupe: alternance
- statut: en production (livrable 4 non terminé)
- annee: 2025-2026
- titre: Module de gestion de stock dans DEDALE
- titreCourt: Stock DEDALE
- image: /images/projets/dedale-stock.webp
- dateDebut: Janv. 2026
- dateFin: Nov. 2026
- lien: ""
- competences: ["Intégration dans un existant", "Modélisation de base de données", "Développement web", "Planification par livrables", "Tests automatisés"]
- technologies: ["PHP", "Oracle", "JavaScript", "AJAX", "Bootstrap", "Playwright"]

### description

Module de suivi du petit matériel informatique ajouté à l'application régionale DEDALE : scan de codes-barres, historique des mouvements, alertes de seuil.

### resume

Le service informatique de Besançon prête câbles, souris et filtres de confidentialité aux utilisateurs, mais ne suivait pas ce stock : on commandait quand on voyait le manque, souvent trop tard. J'ai ajouté à l'application régionale DEDALE un module qui suit le stock, enregistre chaque mouvement par scan de code-barres et prévient quand un seuil est atteint.

### contexte

Projet d'alternance à l'EFS, de janvier à novembre 2026, développé seule dans l'application régionale DEDALE (code des années 2000), avec relecture d'un collègue du pôle développement. Projet découpé en 4 livrables : les trois premiers sont livrés et le module est en production depuis fin juillet 2026 ; le quatrième n'a pas pu être terminé avant la fin de mon alternance. Le module a été présenté à la DSI régionale ; son cahier des charges a été validé par le gestionnaire de parc.

### objectifs

- Donner au gestionnaire de parc une vue de l'état du stock et de l'inventaire.
- Garder une trace de chaque mouvement.
- Alerter avant la rupture, pour éviter les commandes trop tardives.

### fonctionnalites

- Scan successif de codes EAN avec une douchette, sans manipulation entre deux produits (buffer de scan).
- Inventaire du stock en base (l'inventaire réalisé en juin y a été intégré) ; création, modification et désactivation des articles et des catégories.
- Historique des mouvements avec recherche et tri ; annulation d'un mouvement jusqu'à 10 jours après, signalée visuellement avec la date et l'utilisateur ; entrée d'historique à chaque modification manuelle de quantité.
- Alertes de seuil avec trois états (non traitée, en cours, traitée), un commentaire de suivi et un bandeau visuel.

### defis

- probleme: Un code ancien et une base de données peu intuitive, avec des fonctions dépréciées.
  solution: Un dictionnaire de données et un modèle logique écrits pour m'y retrouver, relus tout au long du projet.
- probleme: Respecter les conventions existantes : les fonctions de l'application cherchaient une clé primaire terminée par « _cle ».
  solution: Renommer mes clés plutôt que réécrire les fonctions de l'application.
- probleme: Un produit pouvait être choisi par scan ou par liste, ce qui créait deux variables et des incohérences.
  solution: Une seule clé produit et une liste produits-EAN chargée au démarrage de la page, au lieu d'une requête SQL à chaque scan.
- probleme: Le buffer de scan : un changement de produit en cours de session.
  solution: Enregistrement automatique du scan en attente au changement de produit et à l'expiration du compte à rebours.
- probleme: La fonction existante de nettoyage des saisies encodait aussi le texte en HTML, ce qui cassait l'enregistrement des accents.
  solution: Une fonction de nettoyage dédiée, validée avec un collègue.
- probleme: Une méthode de l'application créait un formulaire dans un formulaire.
  solution: Remplacement par des boutons de soumission HTML.
- probleme: Un retard de plus d'un mois, dû aux missions de maintenance (par exemple la préparation des postes des nouveaux alternants) et à des erreurs qu'on ne voit pas à l'écran, non prévues au planning.
  solution: Priorités réévaluées et certaines fonctionnalités reportées aux livrables suivants.

### role

Seule développeuse du module : cahier des charges avec historique des versions, modélisation des nouvelles tables dans la base Oracle existante, développement PHP et JavaScript, rapports de tests par livrable, tests automatisés Playwright (terminés), présentations au comité de pilotage et à la DSI régionale. Choix de l'outil de tests par comparatif : Playwright retenu face à Cypress pour sa gestion de l'authentification unique (SSO) de DEDALE, son intégration en CI/CD, ses rapports et sa gratuité.

### evolutions

Ce qui reste à faire (livrable 4) :
- Envoi d'alertes par mail : commencé et testé en environnement de développement.
- Impression des étiquettes EAN en ZPL : les codes internes sont générés, l'impression n'est pas terminée.
- Terminal de scan mobile : comparatif de deux modèles (Zebra TC22 et Honeywell EDA52), devis demandé ; la piste initiale était un Raspberry Pi.
- Rôles d'utilisateurs et compte neutre pour le terminal.
- Suivi de versions : le code est archivé à la main en ZIP, l'étape suivante est un dépôt Git.

Ce que je referais : prévoir dans le planning une marge pour les missions de support et pour le débogage.

### traces

- src: /images/traces/dedale-formulaire-scan.webp
  alt: Formulaire de mouvement de stock : scan de l'action et du produit, session de scan avec compte à rebours.
- src: /images/traces/dedale-mld.webp
  alt: Modèle logique de données : tables existantes (rose) et nouvelles tables du module (bleu).
- src: /images/traces/dedale-buffer.webp
  alt: Fonction de soumission du buffer de scan en JavaScript.
- src: /images/traces/dedale-criteres-recette.webp
  alt: Cahier des charges : critères de recette du module.

---

## projet: plazatango-billetterie

- id: 3
- groupe: personnel
- statut: terminé
- annee: 2025-2026
- titre: Analyse de la billetterie du festival PlazaTango (2022-2026)
- titreCourt: Billetterie PlazaTango
- image: /images/projets/plazatango.webp
- dateDebut: Juin 2026
- dateFin: Oct. 2026
- lien: ""
- competences: ["Nettoyage de données", "Analyse statistique", "Visualisation de données", "Rédaction d'un rapport pour un public non technique", "Esprit critique"]
- technologies: ["Python", "pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter"]

### description

À partir de cinq ans de ventes de billets anonymisées, analyse du comportement du public d'un festival de tango et recommandations pour fidéliser les participants.

### resume

L'association PlazaTango organise un festival de tango à Belfort. À partir de cinq ans de ventes de billets anonymisées, j'ai cherché à comprendre qui vient, comment le public revient d'une année à l'autre, et quelles offres pourraient lui donner envie de venir plus souvent.

### contexte

Projet personnel, de juin à octobre 2026, réalisé seule pour l'association PlazaTango. Données : cinq éditions de ventes de billets (2022 à 2026), acheteurs identifiés par un code anonymisé. Livrables : un notebook Jupyter et un rapport de 18 pages écrit pour un lecteur technique comme non technique, remis à l'association, qui l'a jugé très complet. Les chiffres et le rapport ne sont pas publiés ici : ils appartiennent à l'association.

### objectifs

- Comprendre le comportement du public.
- Trouver comment le fidéliser.
- Imaginer des offres qui incitent à participer davantage ou à revenir chaque année.

### fonctionnalites

- Nettoyage : libellés harmonisés entre la billetterie et le programme, prix recalculés pour les éditions vendues sur une autre plateforme, totaux manquants reconstitués, billets mal étiquetés reclassés, billets non aboutis exclus.
- Analyse : chiffre d'affaires par produit, profils d'achat, taux de retour par cohorte d'acheteurs, délais d'achat.
- Restitution : graphiques et tableaux commentés, constats distingués des hypothèses, points à confirmer listés avec leur impact potentiel.

### defis

- probleme: Des données incomplètes ou mal étiquetées (deux plateformes de billetterie, libellés différents, totaux manquants).
  solution: Règles de nettoyage et de reconstitution documentées dans le notebook et signalées dans le rapport.
- probleme: Les données mesurent des ventes, pas la présence réelle, et les Pass ne sont pas rattachés à une activité.
  solution: Les conclusions sont limitées aux ventes, et les hypothèses sont distinguées des constats dans le rapport.
- probleme: Les prix facturés de certains Pass diffèrent de ceux du programme.
  solution: Montants facturés retenus et écart signalé comme point à confirmer.
- probleme: Les éditions 2022 et 2023 ont un autre format de festival.
  solution: Comparaisons centrées sur 2024-2026.

### role

Seule : collecte des exports, nettoyage, analyse, visualisations, rédaction du rapport et des recommandations.

### evolutions

Recommandations remises à l'association pour l'édition 2027, classées de la plus solide aux simples tests, autour de quatre axes : fidéliser le public, clarifier l'offre, tester de nouvelles formules à petite échelle et fiabiliser la collecte de données.

### traces

[]

---

## projet: retrofutur

- id: 4
- carrousel: oui
- groupe: personnel
- statut: version 3 en cours de développement
- annee: 2025-2026
- titre: Retrofutur : un écran d'accueil de téléphone sans distraction
- titreCourt: Retrofutur
- image: /images/projets/retrofutur-laiton.webp
- dateDebut: Mai 2026
- dateFin: aujourd'hui
- lien: https://github.com/Suzdeloffre/Retrofutur
- competences: ["Développement mobile", "Conception d'interface", "Remise en question d'un besoin", "Identité visuelle", "Traitement de données ouvertes", "Tests automatisés"]
- technologies: ["Kotlin", "Jetpack Compose", "API REST (LifeQuest)", "GTFS et GTFS-RT (SNCF, Optymo, Ginko)", "NotificationListenerService", "WorkManager", "Robolectric"]

### description

Application Android qui remplace l'écran d'accueil du téléphone par l'essentiel : l'heure, les messages, la journée et cinq tâches. La version 3 revient à l'objectif de départ, que j'avais perdu de vue.

### resume

Retrofutur est un écran d'accueil Android conçu pour limiter la distraction. Au fil des ajouts, la version 2 était devenue un tableau de bord, et j'ai cessé de l'utiliser. La version 3 repart de l'objectif initial : un sas que l'on traverse, qui montre l'essentiel et ne propose rien d'autre.

### contexte

Projet personnel commencé en mai 2026. En décembre 2026, j'ai fait le constat que je n'utilisais plus ma propre application : plus j'y ajoutais d'éléments, plus elle perdait son sens. J'avais perdu de vue l'objectif de base, qui était d'utiliser mon téléphone de façon délibérée. J'ai donc repris la conception depuis le besoin, avec des maquettes avant de coder.

### objectifs

- Revenir au but premier : un téléphone qui sert dehors et pour communiquer, puis que l'on repose.
- Tenir une règle simple : rien n'entre sur l'accueil sans que quelque chose en sorte.
- Lire un message en entier pour savoir s'il faut répondre maintenant.
- Ressentir le temps qui passe, avec une jauge de la journée autour de l'heure.

### fonctionnalites

- Heure entourée d'une jauge de la journée : la lanterne de la pie marque l'instant présent.
- Messages (SMS, WhatsApp, Discord) lisibles en entier ; le panneau garde sa taille et défile, un petit triangle signale qu'il reste quelque chose à lire.
- Journée et cinq tâches lues dans mon application LifeQuest, à cocher depuis l'accueil, avec les dernières données gardées hors connexion.
- Écran de veille assorti : un hublot, puis l'heure et le nom du prochain rendez-vous.
- « Autre chose… » : pour ouvrir une autre application, il faut taper son nom ; rien n'est suggéré.
- Page des transports conservée : trains Besançon – Belfort en temps réel, bus de Belfort, bus et tram de Besançon.

### defis

- probleme: J'avais cessé d'utiliser l'application : chaque manque appelait un ajout, et chaque ajout l'éloignait de son objectif.
  solution: Retour au besoin, puis suppression de tout ce qui n'y répondait pas (musique, raccourcis, agenda sur 7 jours) et règle « rien n'entre sans que quelque chose sorte » inscrite dans le cahier des charges.
- probleme: Les trois premières maquettes de la version 3 répondaient au besoin, mais leur style était trop enfantin pour moi.
  solution: J'ai gardé le meilleur de chacune (la palette, les onglets, le cadran) dans une seule direction steampunk, construite autour de mon logo, une pie qui porte une lanterne.
- probleme: Beaucoup de notifications auraient agrandi le panneau et repoussé le reste de l'écran.
  solution: Panneau de taille fixe dont le contenu défile, avec un triangle qui disparaît une fois arrivé en bas.
- probleme: Aucun train ne s'affichait : dans l'archive SNCF, le fichier des horaires (90 Mo) est placé avant celui des trajets, et la lecture en flux les perdait tous.
  solution: Archive mise en cache une fois par jour puis lue dans l'ordre nécessaire ; seuls les trajets du jour et les arrêts affichés restent en mémoire.
- probleme: Les bus ne s'affichaient plus : l'adresse du fichier Optymo avait changé.
  solution: Utilisation du lien permanent de data.gouv.fr, qui pointe toujours vers la dernière version.
- probleme: Le bouton de verrouillage ne faisait rien : l'écran d'autorisation d'Android refusait de s'ouvrir depuis l'application.
  solution: Mode de lancement de l'activité corrigé (singleTask au lieu de singleInstance, comme le lanceur d'Android).
- probleme: Relire chaque jour jusqu'à 90 Mo d'horaires vidait la batterie et ralentissait le démarrage.
  solution: Résultats du jour mis en cache (quelques Ko) et calculs faits seulement quand la page transports est visible et l'écran allumé.

### role

Projet réalisé seule : besoin, choix de conception, direction artistique et logo. Maquettes et code de la version 3 réalisés avec l'aide d'un assistant IA.

### evolutions

- Utiliser la version 3 au quotidien et vérifier qu'elle tient son objectif.
- Temps réel des bus : non publié par Optymo, disponible chez Ginko avec une clé d'API à demander.

### traces

- src: /images/traces/retrofutur-laiton-accueil.webp
  alt: Maquette de la version 3, accueil : jauge de la journée avec la pie à la lanterne, mon logo, puis messages, journée et tâches (données fictives).
- src: /images/traces/retrofutur-laiton-veille.webp
  alt: Maquette de la version 3, écran de veille : mon logo, la pie à la lanterne, dans un hublot, et le prochain rendez-vous (données fictives).
- src: /images/traces/retrofutur-pistes.webp
  alt: Recherche : les trois premières maquettes, Crépuscule, Aquarium et Cockpit, dont la version finale reprend la palette, les onglets et le cadran.
- src: /images/projets/retrofutur-v3.webp
  alt: Avant : la version 2, en vert sur noir, avec ses trois pages accueil, planning et transports, devenue un tableau de bord.

---

## projet: farkle

- id: 5
- carrousel: oui
- groupe: personnel
- statut: jouable, toujours en amélioration
- annee: 2025-2026
- titre: Farkle : jeu de dés mobile
- titreCourt: Farkle
- image: /images/projets/farkle.webp
- timbre: timbre6
- dateDebut: Mars 2026
- dateFin: aujourd'hui
- lien: https://github.com/Suzdeloffre/Farkle
- competences: ["Développement mobile et multiplateforme", "Logique de jeu", "Conception d'un bot de jeu", "Tests unitaires", "Optimisation des échanges avec le serveur", "Conception d'une aide pédagogique", "Écoute des retours utilisateurs", "Chiffrement de bout en bout", "Tests de sécurité et de charge"]
- technologies: ["Flutter", "Dart", "Firebase (Firestore, Cloud Functions, App Check)", "TypeScript", "Kotlin", "Jetpack Compose", "Android"]

### description

Jeu de dés inspiré de Kingdom Come: Deliverance II. Refait en Flutter pour Android, iOS et le web : parties en local, contre un bot ou en ligne entre amis, jusqu'à 6 joueurs.

### resume

Jeu de dés inspiré de Kingdom Come: Deliverance II. La première version, en Kotlin pour Android, permet à plusieurs joueurs (deux minimum) de jouer à tour de rôle sur le même appareil, avec une fonction didactique qui explique les règles. Je l'ai refaite en Flutter pour Android, iOS et le web avec une seule base de code, avec le jeu en ligne entre amis. À la demande des joueurs, j'ai ensuite ajouté un bot, Henris le fou du roi, pour jouer seul, et des parties en ligne jusqu'à 6 joueurs.

### contexte

Projet personnel commencé en mars 2026, jouable et toujours en amélioration. Jouable dans le navigateur et installable sur téléphone : https://farkle-jeu.web.app. Code source publié sur GitHub : la version Flutter sur la branche principale, la version Kotlin conservée dans la branche version-kotlin. Les captures montrent la version Kotlin. Les nouveautés de décembre 2026 (bot Henris, parties en groupe, nouvel affichage des dés et du bust, jeu en ligne plus fluide, chat chiffré, notifications fiables sur téléphone, détail des derniers tours) m'ont été demandées par les utilisateurs du jeu.

### objectifs

- Un jeu de dés accessible, même pour ceux qui ne connaissent pas les règles.
- Jouer en ligne entre amis sur Android, iOS et le web, avec une seule base de code.
- Empêcher la triche : en ligne, c'est le serveur qui tire les dés et valide chaque coup.
- Répondre aux demandes des joueurs : jouer seul, jouer à plusieurs amis, mieux voir les dés et un jeu en ligne plus fluide.

### fonctionnalites

- Parties à plusieurs joueurs (deux minimum), en local, à tour de rôle : le premier à 4 000 points gagne.
- Combinaisons du lancer et points de la sélection calculés automatiquement, avant de garder et relancer ou de banquer.
- Tableau des scores après chaque tour.
- Fonction didactique pour apprendre les règles, consultables aussi pendant la partie.
- Version Flutter : jeu local complet, avec des règles réécrites en Dart et couvertes par des tests (calcul des scores, sélections interdites refusées, déroulement d'un tour et d'une partie).
- Version Flutter : chaque joueur choisit l'aide didactique ou un mode strict sans aide, et ce choix est affiché à tous pendant la partie.
- Version Flutter : bouton « Scores » avec le détail des derniers tours (dés lancés, dés gardés, points), gardé par le serveur en ligne pour voir ce qu'a fait l'autre joueur pendant son absence.
- Comptes joueurs (Firebase) : connexion par email ou Google, pseudo unique visible des autres, email privé, suppression du compte. Données hébergées à Paris, protégées par des règles de sécurité testées automatiquement.
- Amis et invitations à jouer : ajout par pseudo, défi lancé à un ami, chacun annonce son mode (aide didactique ou strict), notifications push via des Cloud Functions.
- Parties en ligne entre amis : le serveur tire les dés et valide chaque coup, avec les mêmes règles que l'appli (vérifiées par des cas de test communs). Historique des parties : résultat et points.
- Délai de 24 h par tour (rappel, puis forfait) et nettoyage automatique de la base par une tâche planifiée.
- Version web installable sur téléphone (appli web progressive), sans passer par un store.
- Henris le fou du roi : un bot pour jouer seul, avec des règles de décision que j'ai définies (suites, brelans, seuils de relance selon les dés restants) et une « folie » : de temps en temps, il prend un risque et lance une phrase de bouffon.
- Parties en groupe jusqu'à 6 joueurs : j'invite mes amis, même s'ils ne se connaissent pas, et je deviens l'hôte du salon. Tour de 3 minutes au plus, puis l'hôte choisit de retirer ou non le joueur absent. Quand un joueur atteint 4 000 points, le tour de table se termine et le meilleur score gagne ; un joueur retiré reste au classement, grisé.
- Les dés gardés se rangent à gauche, seuls les dés relancés restent au centre ; au bust, les dés passent en rouge avant le message.
- En ligne, les autres joueurs voient en direct les dés que le joueur sélectionne.
- Chat dans les parties en ligne, chiffré de bout en bout : seuls les joueurs peuvent le lire, pas même le serveur. Accusés de lecture (✓ / ✓✓), pop-up des nouveaux messages, effacement quelques minutes après la fin de la partie.
- Notifications (demande d'ami, invitation, « À vous de jouer ») : notification du téléphone appli fermée, bannière dans l'appli ouverte, rien sur la partie déjà affichée ; la toucher ouvre le bon écran.
- Avant de jouer contre Henris, on choisit le mode (strict ou didactique) ; Henris joue plus vite et le bust est plus court.
- Écran d'attente animé (« Vous entrez dans une taverne… ») et fenêtre des nouveautés à chaque version.

### defis

- probleme: Choisir une techno multiplateforme pour le jeu en ligne, sans serveur à héberger et maintenir.
  solution: Comparaison de Kotlin Multiplatform et de Flutter : choix de Flutter avec Firebase (comptes, base de données, notifications, fonctions serveur), mieux intégrés en Flutter.
- probleme: Proposer un mode sans aide sans laisser passer de coup interdit.
  solution: Des règles qui refusent toute sélection où un dé ne rapporte rien, et une interface qui ne dit pas pourquoi en mode strict.
- probleme: Empêcher la triche en ligne, alors que n'importe quelle appli peut être modifiée.
  solution: Le serveur fait foi : une Cloud Function tire les dés et valide chaque coup ; la base refuse toute écriture directe dans une partie (règles de sécurité testées, puis vérifiées sur le vrai projet).
- probleme: Les règles du jeu existent en double : en Dart dans l'appli, en TypeScript sur le serveur.
  solution: Un même fichier de cas de test vérifié des deux côtés : l'appli et le serveur ne peuvent pas diverger sans qu'un test échoue.
- probleme: Le mode strict ne peut pas être imposé techniquement : les dés sont visibles, une appli modifiée pourrait calculer l'aide.
  solution: Miser sur la transparence : le mode de chaque joueur est affiché à l'adversaire et noté dans l'historique.
- probleme: Chez l'ami qui acceptait un défi : « Impossible de charger la partie ».
  solution: L'appli lisait la partie une seconde avant que le serveur la crée, et la règle de lecture la refusait. Lecture d'une partie absente permise (rien à révéler), test ajouté et bouton « Réessayer ».
- probleme: La base de données a été créée aux États-Unis au lieu de Paris lors d'un déploiement.
  solution: Base vide supprimée puis recréée à Paris ; depuis, je vérifie ce qu'une commande crée automatiquement avant de la lancer.
- probleme: Donner au bot une personnalité de « fou du roi » sans le rendre absurde : il devait prendre des risques environ une fois par partie.
  solution: Simulation de milliers de parties : une partie ne dure qu'environ 6 tours pour lui, et il a environ 4 occasions de prendre un risque. Une chance sur 4 à chaque occasion donne une folie par partie en moyenne, vérifiée par un test.
- probleme: Gérer un joueur qui ne joue plus dans une partie à plusieurs, sans bloquer les autres ni l'exclure trop vite.
  solution: Tour limité à 3 minutes : le tour vaut 0 et l'hôte décide de retirer le joueur ou de le garder. Le délai est constaté par le serveur, qui vérifie l'heure lui-même.
- probleme: Les règles de sécurité de la base ne savent pas parcourir une liste : impossible d'y vérifier que chaque invité est bien un ami de l'hôte.
  solution: Les salons sont créés par des fonctions serveur, qui vérifient chaque amitié ; l'appli ne peut rien y écrire directement.
- probleme: Rendre le jeu en ligne plus fluide sans payer de serveur allumé en permanence.
  solution: Un audit des échanges avec le serveur, puis plusieurs correctifs : la notification de fin de tour ne retarde plus la réponse au joueur, le serveur est réveillé dès l'ouverture d'une partie, un coup n'écrit que ce qui change, les dés roulent à l'écran pendant l'attente. La sélection en direct passe par un petit document à part, validé par les règles de sécurité, plutôt que par un appel au serveur à chaque clic.
- probleme: Les notifications arrivaient sur l'ordinateur mais plus sur le téléphone.
  solution: Diagnostic sur le téléphone, en inspectant l'appli web à distance : le service des notifications du navigateur renouvelait seul l'identifiant de l'appareil, sans prévenir l'appli, et l'ancien était supprimé par le serveur. L'appli réenregistre maintenant l'identifiant à chaque retour au premier plan ; une notification arrive en 1,5 s.
- probleme: Un chat « chiffré » alors que les messages sont stockés chez Firebase.
  solution: Chiffrement de bout en bout : chaque appareil a sa clé, chaque message est chiffré pour les appareils des joueurs ; Firebase ne stocke que du texte illisible. Compatibilité vérifiée entre l'appli et un second programme écrit indépendamment.
- probleme: Vérifier que le jeu tient la charge et résiste à la triche, sans risquer la vraie base.
  solution: Des simulations de parties complètes à 2, 3 et 5 joueurs : 50 parties simultanées sans erreur, 420 tentatives de triche toutes refusées, et des mesures réelles en production (environ 0,1 s par coup). La mise en cache réduit d'environ 30 % les lectures d'une partie à 5 joueurs.
- probleme: GitHub a signalé les clés d'API Firebase comme des secrets exposés.
  solution: Ce sont des identifiants publics, présents dans toute appli publiée. La vraie protection : règles de sécurité, clés restreintes au site et App Check (vérification que les requêtes viennent de l'appli).

### role

Projet réalisé seule.

### evolutions

Refonte en Flutter terminée et en ligne, avec App Check. Les parties en groupe restent à éprouver avec de vrais joueurs.

Pistes d'optimisation encore ouvertes :
- Garder une instance du serveur toujours allumée (environ 2 à 6 € par mois) : le premier appel après une pause prend environ 3 s.
- Alléger la présence des joueurs (près de la moitié des lectures à 5 joueurs) : Realtime Database, qui détecte seul une déconnexion, ou un signal moins fréquent.
- Essayer le chat sur deux téléphones avec de vrais joueurs.

### traces

- src: /images/traces/farkle-configuration.webp
  alt: Configuration de la partie : nombre de joueurs et noms (exemple avec deux joueurs fictifs).
- src: /images/traces/farkle-partie.webp
  alt: Tour de jeu : dés gardés (carré de 1) et points de la sélection avant de banquer.
- src: /images/traces/farkle-regles.webp
  alt: Règles du jeu consultables pendant la partie.
- src: /images/traces/farkle-scores.webp
  alt: Tableau des scores après le premier tour.

---

## projet: the-suzette-time

- id: 6
- groupe: personnel
- statut: en cours de développement
- annee: 2026
- titre: The Suzette Time : un journal personnel du matin, de la une à la radio
- titreCourt: The Suzette Time
- image: /images/projets/the-suzette-time.webp
- timbre: timbre5
- dateDebut: Déc. 2026
- dateFin: aujourd'hui
- lien: https://github.com/Suzdeloffre/TheSuzetteTime
- competences: ["Développement mobile", "Conception d'interface", "Développement d'API", "Traitement de données ouvertes", "Tests d'acceptation"]
- technologies: ["Kotlin", "Jetpack Compose", "Media3 / ExoPlayer", "WorkManager", "AlarmManager", "ContentProvider", "Robolectric", "Python", "FastAPI", "feedparser", "trafilatura", "fastembed", "Gemini Flash (offre gratuite)", "Nemotron (NVIDIA, en secours)", "Piper TTS", "espeak-ng", "sherpa-onnx", "Google Cloud Run", "Cloud Storage", "Secret Manager", "Cloud Scheduler"]

### description

Application Android au style steampunk, en deux rendez-vous : un réveil parlé (météo, agenda, tâches, horoscope) puis, à 10 h, une lettre qui s'ouvre sur un journal de 10 articles et une radio d'époque d'une dizaine de minutes.

### resume

Journal personnel pour Android, en deux rendez-vous. Au réveil, à l'heure choisie, une musique monte puis une voix d'époque donne la météo, l'agenda, trois tâches de ToDoToday et l'horoscope (calculé d'après les astres, pour le divertissement). À 10 h, une lettre arrive : elle s'ouvre sur une « une » de 10 articles choisis parmi 207 flux RSS de 24 thèmes (région Bourgogne-Franche-Comté, France, international, sciences, économie, art, voyage…), dont 3 dossiers détaillés (qui, quoi, où, quand, pourquoi, conséquences) croisés entre plusieurs sources, et sur une émission de radio d'une dizaine de minutes au ton soutenu de la TSF. Une seule voix, la même sur le serveur et sur le téléphone, lit tout.

### contexte

Projet personnel commencé le 2 décembre 2026, en cours de développement. L'application Android lit les tâches de ToDoToday et s'articule avec Retrofutur grâce à un ContentProvider. Un serveur prépare chaque édition la nuit et la met à jour à 9 h 30 si une nouvelle importante est arrivée. Version 3 en service depuis le 10 décembre 2026.

### objectifs

- Remplacer l'ouverture d'applications d'actualité par un journal court, choisi à l'avance, à écouter ou à lire au réveil.
- Ne pas montrer toujours les mêmes sources : au plus un article par source et par édition, et une rotation des sources d'un jour à l'autre.
- Choisir les articles d'après ce que la lectrice veut apprendre, décrit dans un portrait qu'elle écrit elle-même.
- Que le projet reste gratuit à l'usage.

### fonctionnalites

- Réveil parlé à l'heure choisie (musique réglable, puis météo, agenda, tâches et horoscope), sans nouvelles, avec un écran du réveil (pause, arrêt), aussi sur l'écran verrouillé, et un bouton pour le rallumer dans la journée.
- Portrait de lectrice écrit dans les réglages (goûts, attentes, sujets à éviter) : il guide le tri des articles et la rédaction des dossiers et de la radio.
- Journal de 10 h annoncé par une notification « lettre » : une de 10 articles, version longue de chaque article et 3 dossiers croisés entre plusieurs sources gratuites, avec l'auteur et son expertise quand elles sont connues.
- Articles choisis parmi 207 flux RSS, notés selon l'intérêt, la nouveauté, l'importance (nombre de titres similaires), la fraîcheur et la fiabilité de la source (embeddings multilingues).
- Thème décidé par le contenu de l'article, pas par la source (un article national qui parle de Besançon est classé « région »).
- Équilibre des thèmes sur la semaine en pourcentages, ajusté par des votes 👍 / 👎 dans l'application.
- Mémoire d'un mois : redites écartées et liens « Nous vous en parlions » vers une édition passée.
- Mise à jour à 9 h 30 : un article nettement plus important remplace le moins pertinent.
- Univers steampunk : enveloppe, lettre, une « papier » et voix de radio d'époque, la même pour le journal, l'agenda et les tâches (synthèse vocale hors ligne sur le téléphone).
- Génération sur Google Cloud : une API et un job planifié, qui descendent à zéro quand ils ne servent pas.

### defis

- probleme: Rester gratuit : les appels à l'IA et les serveurs coûtent vite de l'argent.
  solution: Au plus 10 appels à l'IA par jour, dont 6 sur le meilleur modèle (offre gratuite de Gemini), et Cloud Run qui descend à zéro, avec des jobs planifiés.
- probleme: Une radio fidèle aux sources, sans recopier le journal.
  solution: Les résumés sont faits par l'IA à partir du texte des articles, puis lus à la façon d'une émission, sans réécrire la une.
- probleme: Éviter de coder à l'aveugle une application qui dépend de l'heure, du réseau et d'autres applications.
  solution: Tests d'acceptation écrits avant le code (scénarios A-01 à A-175), automatisés sur la JVM avec Robolectric quand c'est possible.
- probleme: Le job nocturne dépassait la mémoire prévue (pic à 2,3 Go).
  solution: Pic de mémoire mesuré en local, puis job passé à 4 Go ; il reste dans l'offre gratuite de Cloud Run.
- probleme: Gemini est souvent saturé la nuit : la première semaine, son modèle de secours, moins bon, a rédigé 6 éditions sur 7, et une panne de quota a privé une édition d'IA.
  solution: Comparaison avec Nemotron (NVIDIA, gratuit, sans quota journalier) sur une vraie édition : moins fidèle aux consignes que Gemini Flash, mais meilleur que son secours. Nemotron devient donc le secours de Gemini. Les essais de bout en bout ont fixé ses réglages : sans raisonnement (sinon le journal dépassait le délai deux fois sur trois), réponse reçue au fil de l'eau, 10 minutes au plus par nuit, et chaque relais signalé dans le rapport.
- probleme: Toujours les mêmes sources, et un dossier incohérent : une lettre d'information de Nature mêlait l'eau consommée par l'IA, l'Arctique et l'Iran, et une nouvelle de fiction était racontée comme une information.
  solution: Lettres d'information multi-sujets et fiction écartées dès la collecte, au plus un article par source et par édition, pénalité pour une source retenue les jours précédents, et des consignes de rédaction (un seul sujet par dossier, définitions réservées aux termes techniques, manques d'information signalés). Un portrait de lectrice, écrit dans l'application, guide l'IA.
- probleme: Des articles mal classés (une attaque au Yémen rangée en « moto », un journal national rangé en « région »).
  solution: Thème décidé par le contenu, comparé à une description de chaque thème, avec un filtre géographique des communes de la région ; un thème proposé par l'IA n'est accepté que s'il est plausible d'après le contenu.
- probleme: Une voix difficile à comprendre : la voix anglaise des mots étrangers coupait la phrase, les pauses tombaient au mauvais endroit et des syllabes étaient avalées (le « wear » de streetwear, « Formula One » incompréhensible, « a the Guardian »).
  solution: Extraits comparés à l'écoute en changeant un seul réglage à la fois (filtre, vitesse, pauses, articulation). Une seule voix française, plus lente, avec une pause à chaque virgule ; les mots anglais sont convertis en sons français proches et chaque syllabe est prononcée ; un petit dictionnaire de prononciation modifiable ; et des consignes à l'IA (noms français quand ils existent, jamais « The » devant un nom).
- probleme: La voix de l'agenda et des tâches, celle du téléphone, n'était pas celle de la radio.
  solution: La même voix tourne hors ligne sur le téléphone (sherpa-onnx). Elle était d'abord muette : téléphone en 32 bits, puis une version de la bibliothèque qui ne prononçait plus ces voix ; les journaux du téléphone ont montré la cause, et un test empêche le retour de ces deux erreurs.
- probleme: Passer de 72 à 188 sources : collecte et détection des doublons beaucoup plus longues (2 962 articles, 104 s pour les seuls doublons).
  solution: Titres identiques regroupés avant le calcul, calcul limité au début de chaque article, résultats gardés d'une nuit sur l'autre ; chaque étape est chronométrée dans le rapport de l'édition.
- probleme: Avec autant de sources, choisir les bons articles : éviter les redites et ne pas noyer les sujets de fond sous l'actualité.
  solution: Fiabilité notée par source, poids graduels (fraîcheur décroissante sur 5 jours pour l'actualité, 15 jours pour les intérêts), importance qui croît avec le nombre de titres similaires, et articles déjà diffusés écartés. Pour chaque sujet, l'article retenu est celui de la source gratuite la plus fiable.

### role

Projet réalisé seule.

### evolutions

L'application et le serveur fonctionnent chaque jour depuis décembre 2026. Depuis le 14 décembre 2026, un portrait de lectrice guide le choix et la rédaction. La suite : vérifier à l'écoute l'effet du portrait et de la rotation des sources, trouver des sources de fond pour la danse, l'artisanat d'art et l'anthropologie, analyser un mois complet d'éditions pour régler l'équilibre des thèmes, puis continuer scénario après scénario.

### traces

[]

---

## projet: todotoday

- id: 7
- groupe: personnel
- statut: utilisable, toujours en amélioration
- annee: 2026
- titre: ToDoToday : des tâches qui montent en priorité à l'approche de l'échéance
- titreCourt: ToDoToday
- image: /images/projets/todotoday.webp
- dateDebut: Nov. 2026
- dateFin: aujourd'hui
- lien: https://github.com/Suzdeloffre/ToDoToday
- competences: ["Développement mobile", "Conception d'interface", "Base de données", "Tests unitaires", "Tests d'acceptation"]
- technologies: ["Kotlin", "Jetpack Compose (Material 3)", "Room", "WorkManager", "kotlinx.serialization", "Widget Android (RemoteViews)", "ContentProvider", "JUnit", "Robolectric"]

### description

Application Android de gestion de tâches : priorités qui montent à l'approche de l'échéance, étapes datées, tâches récurrentes, widget d'accueil.

### resume

Application Android écrite en Kotlin avec Jetpack Compose et Room. Chaque tâche a une priorité choisie, qui monte automatiquement quand l'échéance approche et redescend si on la repousse. Une tâche peut être découpée en étapes qui ont chacune leur échéance et leur priorité : la tâche change de place dans la liste au fil des étapes.

### contexte

Projet personnel, réalisé seule, novembre – décembre 2026. ToDoToday fournit aussi les tâches à mon écran d'accueil Retrofutur. Elle sera remplacée à terme par LifeQuest, qui reprend le même modèle de tâches et le même moteur de récurrence.

### objectifs

- Voir d'abord ce qui compte aujourd'hui, sans trier les tâches à la main.
- Finir à temps les tâches longues en donnant une échéance à chaque étape.
- Ne jamais perdre de données lors d'une mise à jour.

### fonctionnalites

- Cinq priorités : « Important et urgent », « Urgent », « Important », « Autre » et « Rapide », avec une montée automatique et réversible à l'approche de l'échéance (seuil réglable).
- Étapes avec échéance et priorité : la première étape non cochée donne sa priorité à la tâche ; la tâche passe par exemple de « Important » à « Rapide », puis « Urgent », jusqu'à la fin.
- Vues liste, matrice d'Eisenhower et calendrier (tâches et étapes), section « Terminées », statistiques et liste de courses.
- Tâches récurrentes : tous les N jours, semaines, mois ou ans, « le 2e mardi », « le dernier jour du mois » ; sauter une occurrence ou arrêter la série en gardant l'historique.
- Widget d'accueil : tâches en retard d'abord, étape en cours affichée, case pour cocher.
- Notifications d'échéance, sauvegarde et restauration au format JSON, accès aux tâches pour Retrofutur.

### defis

- probleme: Une ancienne mise à jour pouvait effacer toutes les tâches, car la base était recréée à chaque changement de schéma.
  solution: Base Room en version 3 avec schéma exporté : toute évolution doit fournir une migration, sinon l'application refuse de démarrer au lieu d'effacer les données.
- probleme: La montée de priorité était définitive : repousser une échéance ne faisait pas redescendre la tâche.
  solution: La priorité choisie est gardée à part et la priorité affichée en est recalculée chaque jour, ce qui rend la montée réversible.
- probleme: Ajouter une échéance et une priorité aux étapes sans risquer les données déjà enregistrées.
  solution: Champs facultatifs ajoutés dans le JSON des sous-tâches, absents quand ils sont vides : les anciennes données se lisent sans migration.
- probleme: Les tests instrumentés désinstallent l'application à la fin, ce qui effacerait mes tâches sur le téléphone.
  solution: Tests fonctionnels sur la JVM avec Robolectric et Room en mémoire, et un scénario d'acceptation par exigence du cahier des charges.

### role

Projet réalisé seule : cahier des charges, architecture, développement et tests.

### evolutions

L'application est utilisée chaque jour. La suite : remplacer ToDoToday par LifeQuest, en reprenant le même modèle de tâches et le même moteur de récurrence.

### traces

[]

---

## projet: lifequest

- id: 8
- groupe: personnel
- statut: en service sur mon PC, toujours en développement
- annee: 2026
- titre: LifeQuest : un ERP personnel gamifié, en microservices
- titreCourt: LifeQuest
- image: /images/projets/lifequest.webp
- dateDebut: Déc. 2026
- dateFin: aujourd'hui
- lien: ""
- competences: ["Architecture logicielle", "Conception d'interface", "Base de données", "Sécurité des données", "Tests unitaires", "Tests d'acceptation", "Déploiement"]
- technologies: ["TypeScript", "Fastify", "Vue 3", "Pinia", "Python", "FastAPI", "PostgreSQL", "NATS JetStream", "Docker Compose", "Caddy", "Vitest", "pytest"]

### description

ERP personnel gamifié dans un univers médiéval : agenda, tâches, projets, notes, inventaires, finances, avec XP, or et quêtes.

### resume

Application web organisée en microservices (planning, notes, maison, finances, progression, IA) derrière une passerelle. Chaque service a sa base PostgreSQL et communique par événements avec NATS JetStream. Les champs sensibles sont chiffrés par utilisateur. L'interface est une carte de château dont chaque salle ouvre un module.

### contexte

Projet personnel commencé en décembre 2026 pour remplacer mon ancien « LIFE OS » et, à terme, l'application Android ToDoToday. Il tourne sur mon PC avec Docker Compose et sert au quotidien.

### objectifs

- Réunir dans une seule application l'agenda, les tâches, les notes, les inventaires et le budget.
- Garder les données sensibles chiffrées et ne rien envoyer à l'extérieur.
- Rendre l'organisation motivante : XP, niveaux, or et quêtes.
- Ne jamais perdre de données lors d'une mise à jour.

### fonctionnalites

- Agenda mensuel et tâches avec étapes, priorités qui montent à l'approche de l'échéance et tâches récurrentes (même moteur que ToDoToday).
- Projets, notes avec éditeur riche, carte du château avec bibliothèque, théâtre, armurerie, garde-manger.
- Salle des coffres : comptes, enveloppes, objectifs d'épargne et prévisions, modelés sur mon classeur Excel de budget.
- Progression : XP selon la priorité et les étapes, séries d'habitudes, quêtes, boutique de récompenses ; les envies chères se débloquent avec l'or gagné.
- Recherche dans les notes « par le sens » avec un modèle d'IA qui tourne sur la machine.

### defis

- probleme: Faire communiquer six services sans perdre d'événement quand l'un d'eux est arrêté.
  solution: Table « outbox » dans chaque base, consommateurs JetStream durables et traitement idempotent : un événement publié pendant un arrêt est traité une seule fois au redémarrage.
- probleme: Chiffrer les données sensibles tout en pouvant chercher dedans.
  solution: Chiffrement AES-GCM par utilisateur et index aveugle (HMAC) pour les recherches exactes ; la recherche par le sens se fait sur des vecteurs calculés localement.
- probleme: Mettre à jour l'application en service sans risquer les données.
  solution: Migrations uniquement additives, script de mise à jour qui sauvegarde toutes les bases avant de reconstruire, et essais dans un environnement Docker isolé.

### role

Projet personnel : cahier des charges, architecture, découpage du travail entre des agents IA (Claude Code), relecture, tests et déploiement.

### evolutions

En service sur mon PC depuis décembre 2026. La suite : l'application mobile avec Capacitor, la synchronisation avec Google Agenda et le remplacement de ToDoToday.

### traces

- src: /images/traces/lifequest-chateau.webp
  alt: Carte du château : chaque salle ouvre un module (bibliothèque, théâtre, armurerie, garde-manger, coffres, trône).
- src: /images/traces/lifequest-taches.webp
  alt: Liste des tâches rangées par priorité, avec l'étape en cours et le retard signalé.
- src: /images/traces/lifequest-coffres.webp
  alt: Salle des coffres : récapitulatif du mois et enveloppes de budget (données inventées).
- src: /images/traces/lifequest-trone.webp
  alt: Salle du trône : niveau, XP restant et journal des gains.
