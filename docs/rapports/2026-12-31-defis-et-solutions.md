# Défis et solutions des projets (31 décembre 2026)

Choix fait parmi toutes les versions présentes dans l'historique git (`projects.md` et `src/content/fr.json`, toutes branches). Critère : la pertinence, pas la date. Six défis au plus par projet. Très peu de défis ont eu plusieurs formulations (seulement The Suzette Time et PlazaTango) : pour les autres, le texte d'origine est aussi le seul. La colonne « Origine » donne le premier commit où le texte apparaît.

## VerifEtiquette

| Défi gardé | Origine |
|---|---|
| Un processus qui n'avait jamais été écrit, notamment sur le moment où coller l'étiquette. | b772b17 |
| Un besoin qui a grandi : vérification des codes-barres, puis fichiers de traces, puis … | b772b17 |
| L'impression en ZPL : mon poste n'avait pas les bons pilotes d'imprimante. | b772b17 |
| La douchette : la touche envoyée en fin de scan n'était pas la même à Besançon et à la … | b772b17 |
| Deux bugs de la recette : un tiret dans la clé du code-barres faussait la validation ; un … | b772b17 |

| Défi écarté | Pourquoi |
|---|---|
| Aucun | tous gardés, sans autre version |

## Stock DEDALE

| Défi gardé | Origine |
|---|---|
| Un code ancien et une base de données peu intuitive, avec des fonctions dépréciées. | b772b17 |
| Respecter les conventions existantes : les fonctions de l'application cherchaient une clé … | b772b17 |
| Un produit pouvait être choisi par scan ou par liste, ce qui créait deux variables et des … | b772b17 |
| Le buffer de scan : un changement de produit en cours de session. | b772b17 |
| La fonction existante de nettoyage des saisies encodait aussi le texte en HTML, ce qui … | b772b17 |
| Un retard de plus d'un mois, dû aux missions de maintenance (par exemple la préparation … | b772b17 |

| Défi écarté | Pourquoi |
|---|---|
| Formulaire créé dans un formulaire (b772b17) | bug mineur, le moins parlant des sept |

## Billetterie PlazaTango

| Défi gardé | Origine |
|---|---|
| Des données incomplètes ou mal étiquetées (deux plateformes de billetterie, libellés … | b772b17 |
| Les données mesurent des ventes, pas la présence réelle, et les Pass ne sont pas … | b772b17 |
| Les prix facturés de certains Pass diffèrent de ceux du programme. | aa6fe45 |
| Les éditions 2022 et 2023 ont un autre format de festival. | b772b17 |

| Défi écarté | Pourquoi |
|---|---|
| Écart sur les prix des Pass, version chiffrée (b772b17) | chiffre non autorisé par l'association |

## Retrofutur

| Défi gardé | Origine |
|---|---|
| J'avais cessé d'utiliser l'application : chaque manque appelait un ajout, et chaque ajout … | 6ce4264 |
| Les événements « journée entière » de l'agenda risquaient de glisser au jour précédent … | 47270c4, repris d'une version antérieure |
| Aucun train ne s'affichait : dans l'archive SNCF, le fichier des horaires (90 Mo) est … | 47270c4 |
| Les bus ne s'affichaient plus : l'adresse du fichier Optymo avait changé. | 47270c4 |
| Le bouton de verrouillage ne faisait rien : l'écran d'autorisation d'Android refusait de … | 47270c4 |
| Relire chaque jour jusqu'à 90 Mo d'horaires vidait la batterie et ralentissait le … | 83ad60e |

| Défi écarté | Pourquoi |
|---|---|
| Affichage des horaires parfois défaillant (b772b17) | aucune solution montrée (« en cours de correction ») |
| Notifications qui agrandissaient le panneau (6ce4264) | détail d'interface |
| Maquettes trop enfantines (6ce4264) | question de goût plus que défi technique |

## Farkle

| Défi gardé | Origine |
|---|---|
| Empêcher la triche en ligne, alors que n'importe quelle appli peut être modifiée. | 1840c1c |
| Les règles du jeu existent en double : en Dart dans l'appli, en TypeScript sur le serveur. | 1840c1c |
| Chez l'ami qui acceptait un défi : « Impossible de charger la partie ». | 1840c1c |
| Les notifications arrivaient sur l'ordinateur mais plus sur le téléphone. | f9aaec7, solution raccourcie |
| Un chat « chiffré » alors que les messages sont stockés chez Firebase. | f9aaec7 |
| Vérifier que le jeu tient la charge et résiste à la triche, sans risquer la vraie base. | f9aaec7 |

| Défi écarté | Pourquoi |
|---|---|
| Choix de Flutter et Firebase (70a36fe) | choix de technologie, déjà lisible dans la fiche |
| Mode sans aide sans coup interdit (70a36fe) | règle de jeu, peu technique |
| Mode strict impossible à imposer (1840c1c) | recoupe le défi anti-triche |
| Base créée aux États-Unis (1840c1c) | erreur de manipulation, peu de compétence montrée |
| Bot « fou du roi » (9a142d6) | réglage de jeu, moins parlant que les six gardés |
| Joueur inactif (9a142d6) | fonctionnement du jeu |
| Règles de sécurité sans parcours de liste (9a142d6) | recoupe le défi anti-triche |
| Jeu plus fluide sans serveur permanent (9a142d6) | solution trop longue et trop détaillée |
| Clés d'API signalées par GitHub (1840c1c) | explication plus que résolution |

## The Suzette Time

| Défi gardé | Origine |
|---|---|
| Rester gratuit : les appels à l'IA et les serveurs coûtent vite de l'argent. | e78b181 |
| Gemini est souvent saturé la nuit : la première semaine, son modèle de secours, moins … | e78b181, solution raccourcie |
| Toujours les mêmes sources, et un dossier incohérent : une lettre d'information de Nature … | 493a8b6, solution raccourcie |
| Des articles mal classés (une attaque au Yémen rangée en « moto », un journal national … | e78b181 |
| Une voix difficile à comprendre : la voix anglaise des mots étrangers coupait la phrase, … | ae4b384, solution raccourcie |
| Passer de 72 à 188 sources : collecte et détection des doublons beaucoup plus longues (2 … | ae4b384 |

| Défi écarté | Pourquoi |
|---|---|
| Rester gratuit, 3 appels à l'IA (8b7b577) | chiffres périmés |
| Radio fidèle aux sources (8b7b577) | problème et solution peu précis |
| Coder à l'aveugle, toutes ses versions (8b7b577 à 493a8b6) | démarche de tests déjà montrée par ToDoToday |
| Mémoire du job nocturne (8b7b577) | recoupe le défi de la gratuité |
| Gemini surchargé, nouveaux essais (8b7b577) | dépassé par le relais Nemotron |
| Voix du téléphone différente de la radio (ae4b384) | recoupe le défi de la voix |
| Choisir les bons articles (ae4b384) | liste de réglages, moins concrète |

## ToDoToday

| Défi gardé | Origine |
|---|---|
| Une ancienne mise à jour pouvait effacer toutes les tâches, car la base était recréée à … | bc63ea0 |
| La montée de priorité était définitive : repousser une échéance ne faisait pas … | bc63ea0 |
| Ajouter une échéance et une priorité aux étapes sans risquer les données déjà … | bc63ea0 |
| Les tests instrumentés désinstallent l'application à la fin, ce qui effacerait mes tâches … | bc63ea0 |

| Défi écarté | Pourquoi |
|---|---|
| Aucun | tous gardés, sans autre version |

## LifeQuest

| Défi gardé | Origine |
|---|---|
| Faire communiquer six services sans perdre d'événement quand l'un d'eux est arrêté. | e134797 |
| Chiffrer les données sensibles tout en pouvant chercher dedans. | e134797 |
| Mettre à jour l'application en service sans risquer les données. | e134797 |

| Défi écarté | Pourquoi |
|---|---|
| Aucun | tous gardés, sans autre version |
