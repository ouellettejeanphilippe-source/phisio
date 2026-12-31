# Suivi du Projet (Worklog)

## 📌 En cours
- Rien en cours.

## 📋 À faire
- **Suivi** : refondre l'onglet (encore orienté musculation : tonnage, heatmap) autour de la
  régularité et du ressenti.
- **Multi-profils** : gérer plusieurs personnes (et donc plusieurs journaux) sur un même appareil.
- **Audio personnalisé** : remplacer les bips de l'AudioContext par des fichiers MP3 choisis par l'utilisateur.
- **Virtualisation de liste** : au-delà de 500 exercices, n'afficher dans le DOM que les éléments visibles.
- **Notifications locales** : rappels de séance et relances d'inactivité.

## ✅ Fait
- [x] Initialisation de la structure de documentation et des règles de l'agent.
- [x] Création des spécifications pour la V3 (`docs/FEATURES_V3.md`).
- [x] Implémenter l'architecture Pattern Stratégie dans `js/app.js`.
- [x] Développer la Heatmap Musculaire Dynamique.
- [x] **Journal de performance persistant** (`js/store.js`) : chaque série validée est
      enregistrée (valeur réalisée, charge, volume) et survit à la fin de la séance.
- [x] **Reprise des charges d'une séance à l'autre** : une séance démarre sur ce qui a
      réellement été réalisé la fois précédente. La surcharge intelligente n'est plus perdue.
- [x] **Reprise d'une séance interrompue** : la séance en cours est persistée en continu et
      un bandeau propose de la reprendre (jusqu'à 12 h plus tard).
- [x] **Sauvegarde & restauration complètes** : export d'une enveloppe versionnée
      (programmes + historique + journal + réglages), import avec choix fusion/remplacement,
      et copie de secours automatique avant toute opération destructrice.
- [x] **Synchronisation non destructive** : la synchronisation Google Sheets ne supprime
      plus les exercices et programmes créés sur l'appareil.
- [x] **CRUD complet** : créer, modifier et supprimer exercices et programmes depuis l'app,
      sans dépendre d'un Google Sheet.
- [x] **Ressenti de séance** : effort, douleur et note libre enregistrés en fin de séance.
- [x] **Statistiques de progression** : série de jours, volume hebdomadaire, temps total et
      graphique d'évolution par exercice.
- [x] **Mises à jour de la PWA** : le Service Worker sert désormais le code en
      « network-first ». Une version installée peut de nouveau être mise à jour.
- [x] **Catalogue d'exercices hors-ligne** (`js/catalogue.js`) : ~900 exercices wger
      téléchargés une fois (582 en français, 880 avec consignes), puis recherche locale
      instantanée et sans connexion.
- [x] **Correctif majeur** : l'endpoint `wger.de/api/v2/exercise/search/` utilisé par
      l'application a été retiré de l'API (404). La recherche web et l'import d'exercices
      ne fonctionnaient plus du tout ; ils passent désormais par le catalogue.
- [x] **Découverte d'exercices** (`js/discover.js`) : suggestions adaptées aux zones
      travaillées et au matériel disponible, recherche par nom / zone / matériel,
      variantes d'un même mouvement.
- [x] **Complètement d'un exercice** : retrouver consignes, muscles, matériel et image
      d'un exercice de la bibliothèque, sans jamais écraser ce que l'utilisateur a écrit.
      Rapprochement strict, choix manuel proposé en cas de doute.
- [x] **Séance guidée** (`js/guide.js`) : l'application mène la séance seule. Elle annonce
      l'exercice, rythme et compte les répétitions à voix haute, chronomètre les maintiens,
      alterne contraction / relâchement, fait changer de côté, enchaîne repos et exercices.
      Rythme réglable et mémorisé par exercice, pause, « Passer » / « Finir la série »
      (seul le travail réellement fait est journalisé), écran maintenu allumé, pause
      automatique si l'app passe en arrière-plan, retour possible au mode manuel.
      Durée estimée affichée sur chaque programme.
- [x] **Écran « Aujourd'hui »** (`js/today.js`) : nouvel accueil. Programme du jour (celui qui
      porte le nom du jour, sinon celui fait il y a le plus longtemps), lancement en un geste,
      semaine en pastilles, chiffres de régularité, dernière séance avec son ressenti,
      raccourcis (Kegel express, séance libre) et choix d'un autre programme.
- [x] **Interface modernisée** : navigation à 4 onglets (Aujourd'hui, Programmes, Exercices,
      Suivi) avec les réglages dans l'en-tête, surfaces épurées, cartes de programmes avec
      durée, dernière fois et bouton ▶ pour démarrer directement, bibliothèque compacte.
- [x] **Correctif** : les fenêtres « File d'attente » et « Modifier » s'ouvraient derrière
      l'écran de séance.
- [x] **Refonte « carnet de physio »** : nouvelle identité (papier, encre bleu-noir, Fraunces
      + Lexend, mode sombre automatique), une seule couleur d'accent, plus d'emoji ni de
      majuscules, plus de pictogrammes génériques. Programmes rangés en « Mes programmes » et
      « Ma semaine », exercices en liste compacte avec leur ligne de prescription.
- [x] **Deuxième feuille Alta (5 février 2026)** ajoutée comme programme « Alta, février 2026 »,
      apportée automatiquement aux données déjà présentes sur l'appareil (`SEED_UPDATES`).
      Les fiches « (PDF 1/2/3) » reprennent le titre des fiches de la clinique.
- [x] **Plusieurs fois par jour** : champ `par_jour`, « Petite routine » sur l'accueil avec ses
      prises du jour (●●○).
- [x] **Réglages simplifiés** : préférences et sauvegarde en premier, Google Sheets, catalogue et
      effacement rangés dans « Avancé ».
- [x] **Déroulé d'une répétition** : chaque exercice peut se découper en étapes chronométrées
      (« Expirez, contractez 5 s → Inspirez, relâchez 5 s »), définies dans la fiche ou réglées
      juste avant la séance (fenêtre « Régler », avec durée estimée et option « garder pour les
      prochaines fois »). La séance guidée annonce chaque étape avec le numéro de répétition.
- [x] **Synchronisation entre appareils par GitHub** (`js/github-sync.js`) : le carnet
      (programmes, exercices, séances, journal) est rangé dans un fichier d'un dépôt GitHub
      privé de l'utilisateur. Synchronisation automatique à l'ouverture et après les
      modifications, fusion quand deux appareils ont changé, jamais pendant une séance.
      Tests : `js/github-sync.test.js` et `tests/e2e/test_github_sync.py` (faux GitHub).
      Reste à valider une fois avec un vrai dépôt et un vrai jeton.
- [x] **Le vrai nom des exercices** (`js/identite.js`) : les 41 exercices de départ sont reliés à
      leur nom courant (« Huit de l'infini » = *Thoracic figure-of-8*), décortiqués (position,
      mouvement, à sentir, à éviter) et, sauf quelques variantes, accompagnés d'une démonstration. Une question par exercice
      ambigu, assistant « Retrouver son nom » pour les autres, recherche par vrai nom ou alias.
- [x] **Bilan pour mon physio** (`js/bilan.js`) : séances, douleur (courbe), effort, exercices faits
      et notes sur 14, 30 ou 90 jours, à copier ou partager.
- [x] **Correctif** : une séance faite le soir (après 19 h ou 20 h au Québec) était comptée au
      lendemain dans le graphique des 7 derniers jours.
- [x] **Visuel pendant la séance** (`js/visuel.js`) : photos du mouvement qui défilent ou vidéo muette
      en boucle, au-dessus du compteur ; choix retenu, photos triées une à une.
- [x] **Pauses logiques entre les exercices** : durée selon le changement de position, le matériel à
      prendre et l'effort ; annoncées à l'écran et à la voix, comptées dans la durée estimée.
- [x] **Tests E2E** : `tests/e2e/test_workout_engine.py` (moteur de séance),
      `tests/e2e/test_progress_tracking.py` (journal, reprise, sauvegarde, CRUD) et
      `tests/e2e/test_catalogue.py` (catalogue, découverte, import, complètement) et
      `tests/e2e/test_guided_session.py` (séance guidée de bout en bout) et
      `tests/e2e/test_today.py` (écran d'accueil) et
      `tests/e2e/test_identite.py` (vrai nom, bilan) et
      `tests/e2e/test_visuel.py` (photos et vidéo pendant la séance).

## 💡 Backlog / Idées
- **Plans d'entraînement intelligents** : génération ou suggestion de programmes dynamiques.
- **Gamification** : trophées et badges au-delà de la série de jours déjà en place.
- **Intégrations** : export/import HealthKit, Google Fit (via Web APIs si applicable).

### 🗄️ Sources de Données Potentielles (Gratuites avec Médias)
- **wger REST API** (https://wger.de/en/software/api) : *intégrée*. Attention, l'endpoint
  de recherche `/exercise/search/` n'existe plus et aucun filtre `search` n'est proposé :
  il faut télécharger le catalogue et chercher localement (voir `js/catalogue.js`).
- **ExerciseDB** (via RapidAPI) : Base de données vaste avec des GIFs et des instructions détaillées (version gratuite souvent limitée en requêtes, à surveiller).
- **MuscleWiki** : Source intéressante pour mapper des exercices aux groupes musculaires avec visuels (souvent scrapé ou API non officielle, à utiliser avec prudence).
- **OpenFoodFacts** : (Si une composante nutrition/suppléments est envisagée à l'avenir).
