# Architecture du Projet

Ce document sert à référencer les décisions techniques, la stack utilisée et le flux de données. L'agent IA doit le mettre à jour lorsque l'architecture globale évolue.

## Stack Technique
- Vanilla JavaScript (ES6+)
- HTML5, CSS3 (Variables CSS, Flexbox, Grid)
- PWA (Service Worker pour l'Offline-First)

## Structure des Dossiers
- `/docs/` : Documentation interne et suivi du projet (`ARCHITECTURE.md`, `WORKLOG.md`, `FEATURES_V3.md`). Le document de référence `SUIVI.md` est à la racine.
- `/js/` : Moteur logique (`app.js`), couche de données (`store.js`), catalogue d'exercices (`catalogue.js`), fonctionnalités de suivi (`coach.js`), découverte d'exercices (`discover.js`), utilitaires (`utils.js`), tests unitaires.
- `/css/` : Feuilles de styles.
- `/assets/` : Icônes et images statiques.
- `/tests/e2e/` : Tests de bout en bout Playwright.
- `index.html` : L'unique point d'entrée UI.

## Découpage des scripts

Les scripts sont chargés dans cet ordre, chacun s'appuyant sur le précédent :

| Fichier | Rôle |
| --- | --- |
| `js/utils.js` | Fonctions pures sans état : visuels SVG de repli (`getExImage`, `hasOwnImage`), échappement HTML (`escapeHtml`), ligne de prescription (`rxParts`, `rxHtml`, `formatShortDuration`). |
| `js/store.js` | **Couche de données.** Journal de performance, historique de séances, sauvegarde/restauration, séance en cours, calculs (volume, série de jours, formatage). |
| `js/catalogue.js` | **Catalogue d'exercices.** Téléchargement et compactage de la base wger, recherche locale, suggestions, rapprochement de noms. Fonctions de calcul pures. |
| `js/identite.js` | **Le vrai nom des exercices.** Fiches (noms, décorticage, démonstration), résolution et assistant de recherche ; fonctions pures testées sous Node, puis rendu. |
| `js/visuel.js` | **Visuel pendant la séance.** Photos ou vidéo de l'exercice ; choix des sources testé sous Node, puis rendu. |
| `js/bilan.js` | **Bilan pour le physio.** Calculs et texte purs testés sous Node, courbe de douleur, partage. |
| `js/app.js` | **Contrôleur.** État global (`db`, `currentWorkout`), navigation, rendu, et machine à états du mode « Séance ». |
| `js/coach.js` | **Fonctionnalités de suivi.** Se branche sur `app.js` : journalisation des séries, reprise des charges, reprise de séance, CRUD bibliothèque/programmes, sauvegarde, statistiques de progression. |
| `js/guide.js` | **Séance guidée.** Déroulé d'une série (fonctions pures testées sous Node) et lecteur qui pilote l'écran de séance : voix, bips, vibrations, minuterie, repos, enchaînement. |
| `js/today.js` | **Écran « Aujourd'hui ».** Choix du programme du jour, semaine, résumé (fonctions pures testées sous Node), puis rendu de l'accueil. |
| `js/discover.js` | **Interface de découverte.** Téléchargement du catalogue, navigateur de recherche et de suggestions, import, complètement d'un exercice existant. |
| `js/github-sync.js` | **Synchronisation entre appareils.** Décision de synchronisation (fonctions pures testées sous Node), appels à l'API GitHub, carte des réglages. |

`js/coach.js`, `js/guide.js`, `js/today.js` et `js/discover.js` accèdent aux variables globales de `js/app.js` (`db`, `currentWorkout`…) : ces déclarations `let` de premier niveau sont partagées entre scripts classiques du même document, ces fichiers étant chargés après `app.js`.

## Clés de stockage (`STORE_KEYS` dans `js/store.js`)

| Clé | Contenu |
| --- | --- |
| `fitness_data` | Bibliothèque d'exercices et programmes (`{exercices, plans}`). |
| `fitness_sessions` | Historique des séances : date, durée, séries, tonnage, ressenti, détail par exercice. |
| `fitness_logs` | Journal de performance par exercice : `{ [exId]: [{date, type, cible, sets, volume}] }`. |
| `fitness_history` | Compteur historique par programme (badge des cartes), conservé pour compatibilité. |
| `fitness_active_session` | Séance en cours, pour la reprise après interruption (valable 12 h). |
| `fitness_snapshot` | Copie de secours prise avant import, synchronisation ou effacement. |
| `fitness_catalogue` | Catalogue d'exercices téléchargé (~900 fiches, ~700 Ko). Volontairement **exclu des sauvegardes** : il est re-téléchargeable, contrairement aux données de l'utilisateur. |
| `sync_url`, `last_sync`, `fitness_sound_pref`, `fitness_prefill_pref` | Réglages. |
| `fitness_seed_version` | Dernière version du contenu de départ appliquée aux données de l'appareil (voir « Mises à jour du contenu de départ »). |
| `fitness_guided_pref`, `fitness_voice_pref` | Séance guidée et guidage vocal (`GUIDE_KEYS` dans `js/guide.js`), activés par défaut. |
| `fitness_visuel_pref` | Visuel pendant la séance : `photos` (défaut) ou `video`. Propre à l'appareil. |
| `fitness_github_repo`, `fitness_github_token`, `fitness_github_state` | Synchronisation GitHub (`GH_KEYS` dans `js/github-sync.js`) : dépôt, jeton d'accès, et état de la dernière synchronisation (`{sha, print, at, error}`). **Jamais exportés ni synchronisés.** |

Toutes les écritures passent par `writeJSON()`, qui intercepte le dépassement de quota : le journal le plus ancien est élagué puis l'écriture est retentée, plutôt que de perdre silencieusement la donnée qui vient d'être produite.

## Flux d'une séance

1. `startWorkout()` clone les exercices du programme, puis `coachPrepareExercises()` remplace les valeurs cibles par la meilleure performance réalisée la dernière fois (préférence « Reprendre mes dernières charges »).
2. Chaque validation de série appelle `coachRecordSet()`, qui mémorise la valeur réellement réalisée (compteur manuel s'il a été utilisé) et la charge du moment.
3. L'état complet est réécrit dans `fitness_active_session` à chaque étape : une interruption (verrouillage, appel, fermeture de l'onglet) ne fait plus perdre la séance.
4. `coachCommitSession()` écrit une entrée par exercice dans `fitness_logs` et une séance détaillée dans `fitness_sessions`, puis purge la séance en cours.
5. Quitter en cours de route propose d'enregistrer le travail déjà réalisé ou de garder la séance en attente.

## Séance guidée (`js/guide.js`)

Par défaut, l'application mène la séance : l'utilisateur n'a plus à valider ses
séries ni à lancer ses minuteurs.

`renderWorkoutStep()` (js/app.js) cède la main à `guideTakeOver()` dès que la
préférence est active. Le lecteur construit le déroulé de la série en cours avec
`buildSetSteps(ex)`, une liste d'étapes `{kind, secs}` :

| Type d'exercice | Étapes |
| --- | --- |
| `reps`, `poids` | une étape `rep` par répétition, au rythme `ex.tempo` (3 s par défaut) |
| `secs` | une étape `hold` |
| `kegel` | `contract` / `relax` alternés, `kegel_on` / `kegel_off` secondes |
| `distance` | une étape `manual` (`secs: null`) : on attend « J'ai terminé » |
| unilatéral | les étapes du côté gauche, `switch` (5 s), puis le côté droit |

Une étape `prepare` annonce chaque nouvel exercice (5 s) ; elle est prise sur la
pause. Entre deux exercices, `guideTransition(avant, apres)` calcule cette pause
(`GUIDE_PAUSE`) : 10 s dans la même position, 20 s s'il faut en changer, 15 s si elle est
inconnue, 10 s de plus pour prendre un matériel, au moins 30 s entre deux efforts sur la
même zone ou entre un effort et de la respiration (planche puis Kegel). Positions et zones viennent de `js/identite.js`. Le repos réglé sur
l'exercice n'est jamais raccourci. L'écran et la voix disent quoi préparer. En mode
manuel, rien ne change : l'utilisateur démarre quand il est prêt. Entre deux séries, le repos `rest`
suffit, ou une mise en place de 3 s s'il est plus court.

La minuterie avance au temps réel écoulé (`Date.now()`), pas au nombre de ticks,
et s'accélère via `guideTimeScale` dans les tests. Fin de série :
`coachRecordSet()` journalise la série ; si l'utilisateur l'a écourtée,
`doneInSet()` remplace la valeur par ce qui a réellement été fait (moyenne par côté
pour un exercice unilatéral). La séance est sauvegardée à chaque série, et une
reprise redémarre la série en cours avec son annonce.

Le rythme réglé pendant la séance est écrit dans `ex.tempo`, dans la bibliothèque :
la séance suivante le reprend. `estimateWorkoutDuration()` applique les mêmes
règles que le lecteur pour afficher la durée d'un programme.

L'écran est maintenu allumé (Screen Wake Lock) et la séance se met en pause
quand l'application passe en arrière-plan. La synthèse vocale (`speechSynthesis`,
voix française) est un confort : sans elle, des bips et vibrations marquent chaque
étape.

### Déroulé d'une répétition (`etapes`)

Un exercice de type `reps`, `poids` ou `kegel` peut porter un champ facultatif
`etapes` : `[{ nom: 'Expirez, contractez', secs: 5 }, { nom: 'Inspirez, relâchez', secs: 5 }]`.
Chaque répétition suit alors ces étapes, dans l'ordre :
- `guideEtapes(ex)` nettoie la saisie (nom non vide, durée entre 0,5 et 120 s,
  arrondie à la demi-seconde, 8 étapes au plus) ;
- `buildSetSteps` produit une étape `{kind: 'phase', label, secs, phase, phases, rep, total}`
  par étape et par répétition ; le déroulé remplace `tempo` et, pour un `kegel`,
  `kegel_on` / `kegel_off` ;
- la voix dit « 3. Expirez, contractez » au début de chaque répétition, puis
  l'étape seule ; `etapeTone()` colore l'étape (effort : expirer, contracter,
  tenir ; calme : inspirer, relâcher) ;
- `doneInSet` compte une répétition quand sa dernière étape est terminée.

L'éditeur (`etapesEditorMount` / `etapesEditorRead`, dans `js/guide.js`) est
partagé par la fiche d'exercice et par la fenêtre « Régler » (`#modal-edit-ex`),
ouverte avant la séance depuis la fiche d'un programme ou pendant la séance. Cette
fenêtre règle aussi séries, répétitions, rythme, repos et côté, affiche la durée
estimée, et reporte les réglages dans la fiche si « Garder ces réglages pour les
prochaines fois » est coché (`applyExSettings`). La ligne de prescription affiche
le déroulé sur sa propre ligne (`rxParts`, partie `flow`).

### Visuel pendant la séance (`js/visuel.js`)

`visuelSources(ex)` choisit quoi montrer : d'abord `ex.image` et `ex.videoUrl`, sinon la
démonstration du vrai nom (`js/identite.js`), et seulement si ce nom est sûr. Les photos
sont celles que YouTube tire de la vidéo ; `VISUEL_PHOTOS` retient les utiles (sans écran
titre). Toute nouvelle vidéo de `IDENTITES` doit être vérifiée de la même façon.
- `visuelRender` ne redessine que si l'exercice ou le choix change : `guideRender` passe à
  chaque répétition, et la vidéo repartirait du début.
- La vidéo est muette et le lecteur n'est chargé que si l'utilisateur choisit « Vidéo »
  (ou s'il n'y a pas de photo).
- Le crédit ouvre la vidéo sur YouTube, au cas où la lecture intégrée serait refusée.
- Hors connexion, le visuel est masqué si ses photos ne se chargent pas.
- `visuelClear` vide la zone à la fin : une vidéo cachée continuerait de jouer.

## Écran « Aujourd'hui » (`js/today.js`)

C'est l'onglet par défaut (`switchTab('today')` à la fin de `init()`). Navigation :
`.nav-item[data-tab]` (Aujourd'hui, Programmes, Exercices, Suivi, et Réglages dans la
barre latérale sur ordinateur) ; sur mobile, les réglages passent par l'icône de
l'en-tête. L'accueil a son propre en-tête : `#main-header` (recherche) y est masqué.

`pickTodayPlan(plans, sessions, now)` choisit le programme à proposer :
1. celui dont le nom contient le jour (« Routine Mardi »), sans tenir compte des
   accents ni de la casse, et sur un mot entier ;
2. sinon, parmi les programmes qui ne sont liés à aucun jour, celui qui n'a jamais été
   fait ou l'a été il y a le plus longtemps (`lastDoneByPlan`).
« Changer de programme » mémorise un choix pour la durée de la visite
(`todayOverridePlanId`).

La semaine (`weekStrip`) va du lundi au dimanche ; chaque jour est `done`, `missed`,
`today` ou `upcoming`. `weekSummary` compte les séances, jours actifs et minutes de la
semaine en cours. L'écran est redessiné en revenant d'une séance (`quitWorkout`).
« Kegel express » lance une séance d'une série de chaque exercice de type `kegel`.

### Plusieurs fois par jour

Un exercice peut porter un champ `par_jour` (entier, ex. `3` pour « 3×/jour » sur la
feuille du physio), en plus de `frequence` (fois par semaine). `dailyRoutine()` réunit
ces exercices en une « Petite routine » dont la cible est le plus grand `par_jour`.
`dosesTakenToday()` compte les séances du jour qui contiennent au moins un de ces
exercices (via `session.exercices[].exId`) : l'accueil affiche les prises en pastilles
(●●○). `startDailyRoutine()` lance la routine (identifiant de séance
`routine_quotidienne`). Le champ est modifiable dans l'éditeur d'exercice (« Fois par jour »).

## Mises à jour du contenu de départ

`SEED_UPDATES` (dans `js/app.js`) liste, par numéro de version, ce que le contenu de
départ apporte de nouveau : exercices, programmes, renommages. Au démarrage,
`upgradeSeedData()` les applique via `applySeedUpdates()` (`js/store.js`, testé sous
Node) puis mémorise la version dans `fitness_seed_version`. Règles :
- un exercice ou un programme n'est **ajouté** que si son identifiant est absent ;
- un **renommage** ne s'applique que si le programme porte encore exactement le nom
  d'origine : un nom modifié par l'utilisateur n'est jamais touché ;
- une version déjà appliquée ne l'est jamais deux fois.

Version 2 : la deuxième feuille d'Alta Physio (5 février 2026), programme
`p-alta-2026` et exercices `alta26-*` ; les fiches « (PDF 1/2/3) » reprennent le titre
des fiches de la clinique St-Luc.

## Interface : le « carnet de physio »

L'application prolonge la feuille remise par le physio : papier chaud, encre bleu-noir,
une ligne de prescription par exercice. Les choix, tous dans `css/style.css` :
- **Jetons** sur `:root` : papier (`--paper`, `--sheet`, `--sheet-raised`, `--inset`),
  encre (`--ink` à `--ink-4`), filets (`--rule-soft`, `--rule`, `--rule-strong`) et sens
  (`--accent` l'encre, `--done` sauge, `--signal` ocre, `--effort` terre cuite,
  `--danger`). Les anciens noms (`--text-primary`, `--accent-color`…) pointent vers
  eux pour le HTML encore généré avec des styles en ligne.
- **Mode sombre** automatique (`prefers-color-scheme`) : la même feuille sous une lampe,
  jamais de noir pur.
- **Profondeur** : filets fins uniquement ; seules les fenêtres ont une ombre.
- **Typographie** : Fraunces pour les titres, Lexend pour le texte (lisible de loin,
  zéros non barrés, chiffres tabulaires pour les durées).
- **Signature** : `.rx`, la ligne de prescription (« 2 × 10 rép. · repos 1 min ·
  3×/jour ») avec un filet d'encre à gauche ; `.num`, les numéros cerclés comme au
  stylo ; `.dose`, les prises du jour.
- **Listes** : programmes et exercices sont des lignes `.ledger-row` (`.plan-row`,
  `.ex-row`) dans un `.ledger`, plus des cartes illustrées. Une image n'est affichée que
  si l'exercice a la sienne (`hasOwnImage`) : plus de pictogramme générique.
- Pas d'emoji dans l'interface, pas de libellés en capitales, pas de confettis.

## Le vrai nom d'un exercice (`js/identite.js`)

`IDENTITES` relie les mots de la feuille du physio au nom courant. Une fiche a un ou
plusieurs mouvements possibles (`options`) ; `question` n'est présent que si la feuille
est ambiguë. `resolveIdentite(ex)` donne l'un de ces statuts :

| Statut | Sens |
| --- | --- |
| `reconnu` | le nom correspond exactement à une fiche sans ambiguïté |
| `a-confirmer` | deux mouvements possibles : l'application pose la question |
| `confirme` | l'utilisateur a tranché |
| `inconnu` | aucune fiche, ou fiche écartée (« Aucun de ceux-là ») |

Le rapprochement est exact (accents et casse mis à part), jamais approximatif. Le choix
est rangé dans l'exercice, sans changer son nom ni ses consignes :
`ex.identite = { cle, nom, en, statut: 'confirme' }`, `{ nom, statut: 'confirme' }` pour un
nom saisi à la main, `{ statut: 'autre' }` pour une fiche écartée. Il suit donc les
sauvegardes et la synchronisation GitHub, et il est conservé lors d'une synchronisation
Google Sheets si l'identifiant et le nom n'ont pas changé. Un nom sûr sert aussi à
« Compléter depuis le catalogue ». Seul un nom sûr est montré dans la liste et le bilan.

Chaque question montre d'où vient l'exercice (`identiteProvenance`) : feuille d'après les tags,
programmes, exercices voisins, dosage et mots-clés vidéo d'origine.

Les vidéos sont des liens YouTube choisis sur leur titre, leur description et leurs
images ; elles n'ont pas été validées par un physio.

## Sauvegarde et restauration

`buildBackup()` produit une enveloppe versionnée `{format, version, exportedAt, data, sessions, history, logs, settings}`. `parseBackup()` accepte aussi l'ancien format d'export (`{exercices, plans}`) afin de ne jamais rejeter une sauvegarde existante. `applyBackup()` applique en mode `replace` ou `merge` (`mergeDb`, `mergeLogs`, `mergeSessions` dédoublonnent par identifiant et par date).

Une copie de secours (`takeSnapshot()`) est prise automatiquement avant tout import, toute synchronisation et tout effacement ; le bouton « Annuler la dernière opération » la restaure.

## Synchronisation Google Sheets

La synchronisation propose désormais une **fusion** lorsque l'appareil contient des créations locales (identifiants préfixés `custom_`, `web_`, `plan_`). L'ancien comportement remplaçait l'intégralité de la base et effaçait donc ces créations à chaque synchronisation.

## Synchronisation entre appareils par GitHub (`js/github-sync.js`)

Le carnet est rangé dans le fichier `carnet-physio.json` d'un dépôt GitHub **privé** de
l'utilisateur, lu et écrit par l'API « contents » avec un jeton d'accès limité à ce
dépôt (« Contents : Read and write »). Le fichier a le format de `buildBackup()`, sans
les réglages (propres à chaque appareil) ni les champs calculés (`ghNormalize`). Chaque
écriture est un commit : le dépôt garde l'historique du carnet. Un dépôt public est
refusé à la connexion (`ghCheckRepo`).

L'appareil retient la version du fichier vue à la dernière synchronisation (`sha`) et
l'empreinte de ses propres données à ce moment (`print`, `ghFingerprint`).
`ghPlanSync` en déduit qui a changé :

| Mode | Situation | Effet |
| --- | --- | --- |
| `init` | le dépôt n'a pas encore de fichier | l'appareil est envoyé |
| `same` | contenus identiques | rien |
| `push` | seul l'appareil a changé | l'appareil remplace le fichier (suppressions comprises) |
| `pull` | seul le dépôt a changé | le fichier remplace l'appareil (suppressions comprises) |
| `merge` | les deux ont changé, ou première rencontre | `mergeDb`, `mergeSessions`, `mergeLogs` ; rien n'est supprimé |

En `merge`, une fiche modifiée des deux côtés garde la version de l'appareil ; à la
première rencontre (ou si l'appareil est vide), c'est celle du dépôt, pour qu'un nouvel
appareil ne recouvre pas le carnet avec le contenu de départ. Un appareil vidé ne vide
jamais le dépôt. Limite connue : en `merge`, une fiche supprimée d'un seul côté revient.

L'écriture envoie le `sha` lu : si un autre appareil a écrit entre-temps, GitHub répond
409 et la synchronisation recommence (`ghSyncOnce`, trois essais). Avant de remplacer
les données de l'appareil, une copie de secours est prise (`takeSnapshot`), et rien
n'est appliqué pendant une séance. Un fichier qui n'est pas un carnet n'est jamais écrasé.

Déclencheurs (`initGithubSync`) : à l'ouverture, au retour dans l'application après
5 minutes, au retour du réseau, et toutes les minutes si les données de l'appareil ont
changé. Les lectures passent `cache: 'no-store'` : sans cela le navigateur resservirait
une réponse de l'API vieille d'une minute.

## Catalogue d'exercices (`js/catalogue.js`)

### Pourquoi un téléchargement complet
L'API wger ne propose **plus** de recherche par sous-chaîne : l'endpoint
`/api/v2/exercise/search/` utilisé jusqu'ici renvoie désormais `404`, et aucun
paramètre `search`/`term` n'est accepté par les endpoints restants (le filtre
`name=` n'admet qu'une égalité exacte, et `language=` est ignoré). La seule
recherche possible est donc locale.

On télécharge `/api/v2/exerciseinfo/` par pages de 100, on projette chaque
fiche vers une forme compacte (~1 Ko contre ~7 Ko), et on range le tout dans
`localStorage`. Mesuré sur la base réelle : **902 exercices, 582 en français,
880 avec consignes, 273 avec image, 706 Ko stockés**. La recherche est ensuite
instantanée et fonctionne hors connexion.

Le HTML des consignes est converti en texte brut (`stripHtml`) : ce contenu
vient d'une source externe et ne doit jamais être réinjecté comme du balisage.

### Rapprochement de noms : la précision avant le rappel
`findCatalogueMatch` ne valide un rapprochement automatique qu'au-delà de
**0,85** de similarité. Ce seuil vient de mesures sur la bibliothèque réelle :
un seuil permissif rapprochait « Rotation des hanches assis » d'« Abduction des
hanches assis », et « Planche avec extension de la hanche » de « Planche avec
extension du bras » — des mouvements différents. Écrire les consignes d'un autre
exercice dans un programme de rééducation est pire que ne rien proposer.

La similarité est symétrique (moyenne harmonique des mots couverts de chaque
côté), ignore les mots vides (`avec`, `des`, `pour`…) et tient compte d'une
table de synonymes français ↔ anglais (`gainage` ↔ `plank`, `pont` ↔ `bridge`…).
En dessous du seuil, `topCatalogueMatches` renvoie les fiches les plus proches
et c'est l'utilisateur qui tranche.

### Suggestions
`suggestNewExercises` note chaque fiche selon les zones que l'utilisateur
travaille réellement (déduites de ses tags via `TAG_TARGETS`), puis :
- **exclut** les exercices réclamant du matériel absent (`inferEquipment` déduit
  le matériel disponible de la bibliothèque) ;
- **amortit** le poids des tags (`sqrt`) pour qu'une zone très étiquetée
  n'écrase pas les autres ;
- **pénalise les fiches fourre-tout** : « Rowing Machine » déclare treize
  muscles et touchait donc à tout ; le score est divisé par la largeur du
  ciblage ;
- **plafonne** à trois suggestions par zone du corps.

Le catalogue wger reste une base de musculation généraliste : les suggestions
sont un point de départ, pas une prescription.

## Service Worker

`sw.js` sert le code de l'application (HTML, JS, CSS) en **network-first** avec repli sur le cache, et les ressources immuables (icônes, polices) en cache-first. La version précédente servait tout depuis le cache sans jamais le rafraîchir : une fois installée sur le téléphone, l'application ne pouvait plus recevoir de mise à jour. Le nom de cache (`fitness-tracker-v6`) doit être incrémenté à chaque changement de la liste de ressources.

### V3 Engine Refactor
- **Pattern Stratégie**: Implémenté via `WorkoutStrategies` dans `js/app.js` pour simplifier le formatage et la gestion des timers actifs.
- **Heatmap Musculaire**: Refonte de la heatmap sur les 7 derniers jours pour se concentrer sur les groupes musculaires en extrayant les tags des exercices.
