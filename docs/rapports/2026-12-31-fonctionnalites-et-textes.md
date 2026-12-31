# Fonctionnalités, contexte, résumé et évolutions : anciennes et nouvelles versions (31 décembre 2026)

Comparaison de toutes les versions de `projects.md` dans l'historique git (toutes branches). « Gain » : la nouvelle version est plus précise ou plus juste. « Perte » : un fait encore vrai a disparu. Les faits repris ont été vérifiés dans le code des projets.

## VerifEtiquette et stock DEDALE

Une seule version de chacune de ces quatre sections : rien à comparer.

## Billetterie PlazaTango

| Section | Changement (commits) | Pourquoi | Bilan | Décision |
|---|---|---|---|---|
| Contexte | b772b17 → aa6fe45 : effectifs retirés, précision que les chiffres appartiennent à l'association | accord de l'association en attente (message de commit) | perte de précision, voulue | inchangé |
| Fonctionnalités | aa6fe45 : nettoyage sans les quantités, résultats chiffrés remplacés par « Restitution » | même raison | perte de précision, voulue | inchangé |
| Évolutions | aa6fe45 : recommandations détaillées résumées en quatre axes | même raison | perte, voulue | inchangé |

## Retrofutur

| Section | Changement (commits) | Pourquoi | Bilan | Décision |
|---|---|---|---|---|
| Résumé | 47270c4 : trois pages décrites ; 6ce4264 : récit de l'abandon de la version 2 | refonte de l'application (version 3) | gain : une décision est expliquée | inchangé |
| Contexte | 1e5901c : date de début ; 6ce4264 : constat et retour au besoin | date complétée, puis version 3 | gain | inchangé |
| Fonctionnalités | 47270c4, 83ad60e : détail des transports et des notifications ; 6ce4264 : liste réécrite pour la version 3 | la version 3 supprime des fonctions | perte sur les transports et les messages, résumés en une ligne | détails encore vrais repris de 83ad60e ; agenda sur 7 jours, raccourcis et pages non repris (supprimés) |
| Évolutions | 47270c4, 83ad60e : pistes au fil des versions ; 6ce4264 : « utiliser la version 3 » | pistes réalisées ou dépassées | neutre | inchangé |

## Farkle

| Section | Changement (commits) | Pourquoi | Bilan | Décision |
|---|---|---|---|---|
| Résumé | 0ff6551 : deux joueurs ou plus ; 70a36fe : refonte Flutter ; 9a142d6 : bot et parties à 6 | le jeu a grandi | gain | inchangé |
| Contexte | 8 versions : liens, dates, puis liste des nouveautés allongée (f9aaec7, 00b9925) | ajouts successifs | gain, mais la liste des nouveautés répète les fonctionnalités | inchangé, à raccourcir si souhaité |
| Fonctionnalités | 11 versions, presque uniquement des ajouts (0ff6551 à 00b9925) | une fonction nouvelle par commit | gain en faits, liste devenue longue | inchangé, rien de perdu |
| Évolutions | piste vague (b772b17), étapes de la refonte, puis optimisations mesurées (9a142d6, f9aaec7) | les étapes ont été réalisées | gain : chiffres et arbitrages | inchangé |

## The Suzette Time

| Section | Changement (commits) | Pourquoi | Bilan | Décision |
|---|---|---|---|---|
| Résumé | ae4b384 : 188 flux ; e78b181 : 10 articles et dossiers ; 493a8b6 : 207 flux ; b0f185d : horoscope du dimanche et enceinte | versions 2 et 3 du projet, puis recentrage sur le journal | gain, sauf la phrase sur la voix unique retirée en b0f185d | phrase reprise |
| Contexte | e78b181 : mise à jour de 9 h 30 ; b0f185d : plus de lecture de l'agenda et des tâches | évolution du projet | neutre | inchangé |
| Fonctionnalités | ae4b384, e78b181, 493a8b6 : nouvelles fonctions ; b0f185d : radio sur l'enceinte et horoscope | évolution du projet | gain | inchangé ; les résumés d'articles payants (retirés en e78b181) ne sont plus produits |
| Évolutions | les pistes changent à chaque version | pistes traitées, nouvelles pistes | neutre | inchangé |

## ToDoToday

| Section | Changement (commits) | Pourquoi | Bilan | Décision |
|---|---|---|---|---|
| Contexte, fonctionnalités, évolutions | e1417fb : passage au passé, LifeQuest a pris le relais | ToDoToday n'est plus utilisée (message de commit) | gain : plus juste | inchangé |

## LifeQuest

| Section | Changement (commits) | Pourquoi | Bilan | Décision |
|---|---|---|---|---|
| Résumé | b772b17 → e134797 : l'intention remplacée par l'architecture | le code existe désormais | gain technique, mais le « pourquoi » avait disparu | intention reprise de b772b17, architecture conservée |
| Contexte | e134797 : projet commencé ; e1417fb : ToDoToday remplacée | avancement | gain | inchangé |
| Fonctionnalités | e134797 : première liste | le code existe désormais | gain | inchangé |
| Évolutions | e134797, e1417fb : étape réalisée retirée | avancement | gain | inchangé |
