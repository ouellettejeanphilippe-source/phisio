
        function triggerHaptic() { if (navigator.vibrate) navigator.vibrate(50); }

        let db = { exercices: [], plans: [] };

const DEFAULT_DATA = {
    "exercices": [
        {
            "id": "1",
            "nom": "Exercice de Kegel avec Expiration",
            "tags": "Santé Pelvienne, Respiration, Alta",
            "series": 2,
            "valeur": 10,
            "type": "kegel",
            "repos": 60,
            "description": "Contractez le plancher pelvien pendant l'expiration buccale, puis relâchez complètement pendant l'inspiration nasale. Gardez le ventre souple.",
            "video": "kegel+breathing+physio",
            "frequence": 5,
            "kegel_on": 5,
            "kegel_off": 5
        },
        {
            "id": "2",
            "nom": "Rotation des hanches assis",
            "tags": "Santé Pelvienne, Mobilité, Alta",
            "series": 3,
            "valeur": 30,
            "type": "reps",
            "repos": 30,
            "description": "Assis, effectuez de rotations avec le bassin pour mobiliser les hanches et le bas du dos.",
            "video": "seated+ball+hip+rotation",
            "frequence": 5
        },
        {
            "id": "3",
            "nom": "Huit de l'infini",
            "tags": "Thoracique, Mobilité, Alta",
            "series": 2,
            "valeur": 20,
            "type": "reps",
            "repos": 30,
            "description": "Maintenez vos mains sur vos coudes opposés et dessinez un chiffre huit horizontal (symbole de l'infini) devant vous. Laissez le tronc suivre.",
            "video": "thoracic+rotation+paddle",
            "frequence": 5
        },
        {
            "id": "4",
            "nom": "Étirement du dos vers l'arrière",
            "tags": "Postural, Extension, Alta",
            "series": 3,
            "valeur": 10,
            "type": "reps",
            "repos": 45,
            "description": "Effectuez une extension du dos en pour ouvrir la cage thoracique et étirer les abdominaux.",
            "video": "seated+back+extension",
            "frequence": 5
        },
        {
            "id": "5",
            "nom": "Équilibre sur ballon de stabilité",
            "tags": "Stabilité, Core, Alta",
            "series": 2,
            "valeur": 60,
            "type": "secs",
            "repos": 45,
            "description": "Maintenez une position stable sur le ballon. Pour augmenter la difficulté, essayez de lever un talon ou un pied légèrement.",
            "video": "stability+ball+balance",
            "frequence": 5
        },
        {
            "id": "6",
            "nom": "Glissement des bras au mur",
            "tags": "Thoracique, Posture, PDF 1",
            "series": 2,
            "valeur": 20,
            "type": "reps",
            "repos": 45,
            "description": "Assis au sol, dos et fesses contre le mur. Appuyez la tête (menton rentré), épaules, coudes et poignets au mur (coudes à 90 degrés). Glissez les bras vers le haut.",
            "video": "wall+slides+physio",
            "frequence": 3
        },
        {
            "id": "7",
            "nom": "Rétraction des omoplates (Bras hauts)",
            "tags": "Dos, Renforcement, PDF 1",
            "series": 2,
            "valeur": 20,
            "type": "reps",
            "repos": 45,
            "description": "Couché sur le ventre, bras allongés vers le haut, pouces vers le plafond. Soulevez coudes et mains en rapprochant et abaissant les omoplates.",
            "video": "prone+scapular+retraction",
            "frequence": 3
        },
        {
            "id": "8",
            "nom": "Rétraction des omoplates (Mains à la tête)",
            "tags": "Dos, Renforcement, PDF 1",
            "series": 2,
            "valeur": 10,
            "type": "reps",
            "repos": 45,
            "description": "Couché sur le ventre, mains derrière la tête. Soulevez les coudes de la surface en rapprochant vos omoplates ensemble sans tirer sur la nuque.",
            "video": "prone+retraction+hands+head",
            "frequence": 3
        },
        {
            "id": "9",
            "nom": "Rétraction des omoplates (Bras en W)",
            "tags": "Dos, Renforcement, PDF 1",
            "series": 2,
            "valeur": 10,
            "type": "reps",
            "repos": 45,
            "description": "Couché sur le ventre, bras vers le haut, coudes fléchis à 90 degrés (forme de W), pouces vers le haut. Soulevez coudes et mains en serrant les omoplates.",
            "video": "prone+W+raise",
            "frequence": 3
        },
        {
            "id": "10",
            "nom": "Planche latérale avec extension et abduction",
            "tags": "Core, Fessiers, PDF 1",
            "series": 2,
            "valeur": 10,
            "type": "secs",
            "repos": 45,
            "description": "En planche latérale sur les genoux, levez la jambe supérieure vers le haut et l'arrière en diagonale avec rotation externe (orteils vers le haut).",
            "video": "side+plank+abduction",
            "frequence": 3
        },
        {
            "id": "11",
            "nom": "Planche latérale avec cercles de jambe",
            "tags": "Core, Fessiers, PDF 1",
            "series": 2,
            "valeur": 10,
            "type": "secs",
            "repos": 45,
            "description": "En planche latérale sur les genoux, jambe supérieure tendue. Effectuez des cercles contrôlés, orteils pointés vers le haut pour engager les fessiers.",
            "video": "side+plank+circles",
            "frequence": 3
        },
        {
            "id": "12",
            "nom": "Redressement assis partiel",
            "tags": "Abdominaux, Renforcement, PDF 1",
            "series": 1,
            "valeur": 15,
            "type": "reps",
            "repos": 0,
            "description": "Couché sur le dos, genoux pliés. Rentrez le menton. Soulevez tête et épaules en dirigeant les mains vers les genoux. Expirez en montant.",
            "video": "partial+crunch+physio",
            "frequence": 3
        },
        {
            "id": "13",
            "nom": "Maintien abdominal isométrique",
            "tags": "Abdominaux, Stabilité, PDF 1",
            "series": 1,
            "valeur": 15,
            "type": "secs",
            "repos": 0,
            "description": "Couché sur le dos, écrasez le sol avec le bas du dos (nombril rentré). Soulevez les épaules et les pieds à quelques centimètres du sol.",
            "video": "iso+abs+hold",
            "frequence": 3
        },
        {
            "id": "14",
            "nom": "Planche avec extension de la hanche",
            "tags": "Core, Fessiers, PDF 1",
            "series": 2,
            "valeur": 15,
            "type": "secs",
            "repos": 45,
            "description": "En planche sur les coudes, soulevez une jambe étendue sans arquer le dos. Maintenez la ligne droite tête-épaules-bassin.",
            "video": "plank+leg+lift",
            "frequence": 3
        },
        {
            "id": "15",
            "nom": "Série 5x5 Scapulaire (Y-U-T-W-I)",
            "tags": "Épaules, Posture, PDF 2",
            "series": 5,
            "valeur": 5,
            "type": "reps",
            "repos": 30,
            "description": "Debout avec élastique. Formez successivement les lettres Y, U, T, W et I. Maintenez chaque position 3 secondes en gardant les omoplates basses.",
            "video": "YTW+scapular",
            "frequence": 3
        },
        {
            "id": "16",
            "nom": "Mouvement I-Y-T à quatre pattes",
            "tags": "Épaules, Stabilité, PDF 2",
            "series": 5,
            "valeur": 3,
            "type": "reps",
            "repos": 30,
            "description": "À quatre pattes, soulevez le bras en avant (I), en diagonale (Y) puis sur le côté (T). Stabilisez bien l'omoplate pendant le mouvement.",
            "video": "quadruped+IYT",
            "frequence": 3
        },
        {
            "id": "17",
            "nom": "Élévations latérales tronc penché",
            "tags": "Épaules, Dos, PDF 2",
            "series": 3,
            "valeur": 12,
            "type": "reps",
            "repos": 45,
            "description": "Genoux fléchis, penché vers l'avant, dos droit. Soulevez les poids sur le côté en ligne avec les épaules sans avancer la tête.",
            "video": "bent+over+lateral+raises",
            "frequence": 3
        },
        {
            "id": "18",
            "nom": "Stabilisation avec adduction horizontale",
            "tags": "Pectoraux, Stabilité, PDF 2",
            "series": 3,
            "valeur": 12,
            "type": "reps",
            "repos": 45,
            "description": "Dos sur le ballon (pont), corps en ligne droite. Levez les poids au plafond puis descendez-les sur les côtés avec coudes légèrement fléchis.",
            "video": "stability+ball+chest+fly",
            "frequence": 3
        },
        {
            "id": "19",
            "nom": "Auto-grandissement postural",
            "tags": "Posture, Cervical, PDF 3",
            "series": 1,
            "valeur": 10,
            "type": "reps",
            "repos": 0,
            "description": "Debout, imaginez une ficelle au sommet de votre tête qui vous tire vers le plafond. Allongez la colonne en respirant normalement.",
            "video": "auto+grandissement+physio",
            "frequence": 4
        },
        {
            "id": "20",
            "nom": "Extension et rétraction avec élastique",
            "tags": "Dos, Posture, PDF 3",
            "series": 2,
            "valeur": 10,
            "type": "reps",
            "repos": 45,
            "description": "Debout, tirez l'élastique vers l'arrière le plus loin possible en collant les omoplates et en reculant les coudes sans monter les épaules.",
            "video": "band+scapular+retraction",
            "frequence": 4
        },
        {
            "id": "21",
            "nom": "Toucher les orteils sur une jambe",
            "tags": "Équilibre, Jambes, PDF 3",
            "series": 4,
            "valeur": 10,
            "type": "reps",
            "repos": 30,
            "description": "En équilibre sur une jambe, penchez-vous vers l'avant (dos droit) pour toucher le sol. Utilisez les ischio-jambiers pour revenir debout.",
            "video": "single+leg+deadlift",
            "frequence": 4
        },
        {
            "id": "22",
            "nom": "Squat bulgare (Pied arrière élevé)",
            "tags": "Jambes, Fessiers, PDF 3",
            "series": 4,
            "valeur": 10,
            "type": "reps",
            "repos": 45,
            "description": "Position de fente, pied arrière élevé sur une marche. Fléchissez les genoux pour abaisser le corps sans déplacer le poids vers l'avant.",
            "video": "bulgarian+split+squat",
            "frequence": 4
        },
        {
            "id": "23",
            "nom": "Planche abdominale classique",
            "tags": "Core, Renforcement, PDF 3",
            "series": 1,
            "valeur": 30,
            "type": "secs",
            "repos": 0,
            "description": "En appui sur coudes et orteils, menton rentré. Soulevez le bassin pour créer une ligne droite. Ne laissez pas le bas du dos s'arquer.",
            "video": "plank+form",
            "frequence": 4
        },
        {
            "id": "24",
            "nom": "Pompes sur genoux (Amplitude de mouvement augmentée)",
            "tags": "Pectoraux, Renforcement, PDF 3",
            "series": 3,
            "valeur": 10,
            "type": "reps",
            "repos": 60,
            "description": "Mains sur haltères, descendez en un bloc (ligne droite tête-genoux). Les haltères permettent de descendre plus bas qu'au sol.",
            "video": "push+ups+dumbbells",
            "frequence": 4
        },
        {
            "id": "25",
            "nom": "Renforcement en extension (Prone)",
            "tags": "Dos, Chaîne postérieure, PDF 3",
            "series": 2,
            "valeur": 10,
            "type": "reps",
            "repos": 45,
            "description": "Couché sur le ventre, bras derrière la tête, menton rentré. Soulevez le haut du corps en rapprochant les omoplates sans lever les pieds.",
            "video": "prone+back+extension",
            "frequence": 4
        },
        {
            "id": "26",
            "nom": "Enfiler l'aiguille (Rotation thoracique)",
            "tags": "Mobilité, Thoracique, PDF 3",
            "series": 2,
            "valeur": 10,
            "type": "reps",
            "repos": 30,
            "description": "À quatre pattes, passez une main sous le corps pour créer une rotation, puis ouvrez grand vers le plafond. Suivez la main du regard.",
            "video": "thread+the+needle",
            "frequence": 4
        },
        {
            "id": "27",
            "nom": "Étirement du muscle trapèze supérieur",
            "tags": "Cervical, Étirement, PDF 3",
            "series": 1,
            "valeur": 30,
            "type": "secs",
            "repos": 0,
            "description": "Bras derrière le dos pour abaisser l'épaule. Inclinez la tête du côté opposé et tournez-la légèrement. Maintenez l'étirement.",
            "video": "upper+trap+stretch",
            "frequence": 4
        },
        {
            "id": "28",
            "nom": "Étirement de l'élévateur de l'omoplate",
            "tags": "Cervical, Étirement, PDF 3",
            "series": 1,
            "valeur": 30,
            "type": "secs",
            "repos": 0,
            "description": "Main derrière la fesse. Tournez la tête à 45 degrés opposés et regardez vers le bas (aisselle). Tirez doucement avec l'autre main.",
            "video": "levator+scapulae+stretch",
            "frequence": 4
        },
        {
            "id": "29",
            "nom": "Mouvement Bird-Dog (Oiseau-Chien)",
            "tags": "Core, Stabilité, Ajouts",
            "series": 3,
            "valeur": 10,
            "type": "reps",
            "repos": 45,
            "description": "À quatre pattes, tendez simultanément le bras et la jambe opposés en gardant le dos parfaitement stable.",
            "video": "bird+dog",
            "frequence": 3
        },
        {
            "id": "30",
            "nom": "Challenge Planche abdominale (2 minutes)",
            "tags": "Challenge, Core, Ajouts",
            "series": 1,
            "valeur": 120,
            "type": "secs",
            "repos": 0,
            "description": "Maintenez la position de planche parfaite. Respirez profondément. Travail de l'endurance musculaire du centre.",
            "video": "plank+2+minutes",
            "frequence": 3
        },
        {
            "id": "31",
            "nom": "Série Y-U-T-W-I sur ballon de stabilité",
            "tags": "Dos, Épaules, Ajouts",
            "series": 3,
            "valeur": 10,
            "type": "reps",
            "repos": 45,
            "description": "Ventre sur le ballon, enchaînez les positions de bras pour renforcer toute la chaîne postérieure et les fixateurs d'omoplates.",
            "video": "ball+IYT",
            "frequence": 3
        },
        {
            "id": "32",
            "nom": "Happy Baby",
            "tags": "Étirement, Mobilité",
            "series": 1,
            "valeur": 300,
            "type": "secs",
            "repos": 60,
            "description": "Happy Baby",
            "video": "happy+baby+pose",
            "frequence": 5
        },
        {
            "id": "33",
            "nom": "Child's pose",
            "tags": "Étirement, Mobilité",
            "series": 1,
            "valeur": 300,
            "type": "secs",
            "repos": 60,
            "description": "Child's pose",
            "video": "childs+pose",
            "frequence": 5
        },
        {
            "id": "34",
            "nom": "Étirement en chevalier",
            "tags": "Étirement, Jambes",
            "series": 2,
            "valeur": 120,
            "type": "secs",
            "repos": 30,
            "description": "Étirer l'aine avec les mains",
            "video": "kneeling+hip+flexor+stretch",
            "frequence": 5
        },
        {
            "id": "35",
            "nom": "Respirations avec lever de jambes",
            "tags": "Respiration, Core",
            "series": 3,
            "valeur": 10,
            "type": "reps",
            "repos": 30,
            "description": "En expirant, remonter les jambes perpendiculaires au sol",
            "video": "leg+raises+breathing",
            "frequence": 5
        },
        {
            "id": "36",
            "nom": "Planche",
            "tags": "Core, Gainage",
            "series": 3,
            "valeur": 60,
            "type": "secs",
            "repos": 60,
            "description": "Planche ben standard",
            "video": "plank+form",
            "frequence": 1
        }
    ],
    "plans": [
        {
            "id": "p1",
            "nom": "Santé Pelvienne (Alta)",
            "description": "Focus plancher pelvien et posture sur ballon.",
            "goal": 5,
            "exercices_ids": [
                "1",
                "2",
                "3",
                "4",
                "5",
                "32",
                "33",
                "34",
                "35",
                "36"
            ]
        },
        {
            "id": "p2",
            "nom": "Mobilité Thoracique (PDF 1)",
            "description": "Ouverture thoracique et renforcement du haut du dos.",
            "goal": 3,
            "exercices_ids": [
                "6",
                "7",
                "8",
                "9",
                "10",
                "11",
                "12",
                "13",
                "14"
            ]
        },
        {
            "id": "p3",
            "nom": "Stabilité Épaules (PDF 2)",
            "description": "Stabilisation scapulaire et rotateurs avec élastique.",
            "goal": 3,
            "exercices_ids": [
                "15",
                "16",
                "17",
                "18"
            ]
        },
        {
            "id": "p4",
            "nom": "Posture & Équilibre (PDF 3)",
            "description": "Grandissement postural et étirements complets.",
            "goal": 4,
            "exercices_ids": [
                "19",
                "20",
                "21",
                "22",
                "23",
                "24",
                "25",
                "26",
                "27",
                "28"
            ]
        },
        {
            "id": "p5",
            "nom": "Core & Chaîne Postérieure",
            "description": "Gainage profond, Bird-Dog et travail spécifique sur ballon.",
            "goal": 3,
            "exercices_ids": [
                "29",
                "30",
                "31"
            ]
        },
        {
            "id": "p6",
            "nom": "Routine Lundi",
            "description": "Pelvien, Thoracique et Posture.",
            "goal": 1,
            "exercices_ids": [
                "1",
                "2",
                "3",
                "6",
                "7",
                "19",
                "23"
            ]
        },
        {
            "id": "p7",
            "nom": "Routine Mardi",
            "description": "Scapulaire, Postural et Core.",
            "goal": 1,
            "exercices_ids": [
                "1",
                "15",
                "16",
                "19",
                "20",
                "22",
                "29"
            ]
        },
        {
            "id": "p8",
            "nom": "Routine Mercredi",
            "description": "Pelvien, Mobilité et Ballon.",
            "goal": 1,
            "exercices_ids": [
                "1",
                "2",
                "3",
                "5",
                "26",
                "31"
            ]
        },
        {
            "id": "p9",
            "nom": "Routine Jeudi",
            "description": "Thoracique, Épaules et Gainage.",
            "goal": 1,
            "exercices_ids": [
                "1",
                "4",
                "6",
                "7",
                "8",
                "15",
                "17",
                "23"
            ]
        },
        {
            "id": "p10",
            "nom": "Routine Vendredi",
            "description": "Postural, Jambes et Étirements.",
            "goal": 1,
            "exercices_ids": [
                "1",
                "19",
                "21",
                "22",
                "24",
                "27",
                "28"
            ]
        },
        {
            "id": "p11",
            "nom": "Routine Samedi",
            "description": "Intensif : Core et Scapulaire.",
            "goal": 1,
            "exercices_ids": [
                "1",
                "5",
                "11",
                "15",
                "18",
                "29",
                "30"
            ]
        },
        {
            "id": "p12",
            "nom": "Routine Dimanche",
            "description": "Récupération : Mobilité et Étirements.",
            "goal": 1,
            "exercices_ids": [
                "1",
                "3",
                "19",
                "26",
                "27",
                "28",
                "31"
            ]
        }
    ]
};

/**
 * Nouveautés du contenu de départ, apportées une seule fois aux données déjà
 * présentes sur l'appareil (voir applySeedUpdates dans js/store.js). Rien de
 * ce que l'utilisateur a créé ou modifié n'est écrasé.
 */
const SEED_UPDATES = [
    {
        version: 2,
        // Deuxième prescription d'Alta Physio, feuille du 5 février 2026.
        exercices: [
            {
                id: 'alta26-bascules',
                nom: 'Bascules du bassin assis',
                tags: 'Santé Pelvienne, Mobilité, Alta 2026',
                importance: '1-Haute',
                series: 1, valeur: 30, type: 'reps', repos: 0,
                par_jour: 3,
                description: "Assis, basculez lentement le bassin vers l'avant puis vers l'arrière. Le mouvement vient du bassin, le haut du corps reste calme. 30 fois, 3 fois par jour.",
                video: 'seated+pelvic+tilt'
            },
            {
                id: 'alta26-extension',
                nom: 'Extension neutre du dos, coudes levés',
                tags: 'Thoracique, Posture, Alta 2026',
                importance: '1-Haute',
                series: 1, valeur: 10, type: 'reps', repos: 0,
                par_jour: 3,
                description: "Redressez le dos jusqu'en position neutre et soulevez les coudes pendant l'extension. Revenez lentement. 10 fois, 3 fois par jour.",
                video: 'seated+thoracic+extension+elbows'
            },
            {
                id: 'alta26-huit',
                nom: "Huit de l'infini, coudes tenus",
                tags: 'Thoracique, Mobilité, Alta 2026',
                importance: '1-Haute',
                series: 1, valeur: 20, type: 'reps', repos: 0,
                par_jour: 3,
                description: "Tenez vos coudes de chaque côté et dessinez un huit couché (∞) devant vous. 20 fois, 2 à 3 fois par jour. Progression : augmentez l'amplitude selon votre confort.",
                video: 'thoracic+figure+eight'
            },
            {
                id: 'alta26-kegel',
                nom: 'Kegel couché',
                tags: 'Santé Pelvienne, Respiration, Alta 2026',
                importance: '1-Haute',
                series: 3, valeur: 10, type: 'kegel', repos: 60,
                kegel_on: 5, kegel_off: 5,
                frequence: 5,
                description: "Couché, contractez le plancher pelvien à l'expiration et relâchez-le à l'inspiration. 10 fois, 2 à 3 séries, 1 minute de repos entre les séries, 5 fois par semaine.",
                video: 'lying+kegel+breathing'
            },
            {
                id: 'alta26-equilibre',
                nom: 'Équilibre assis sur ballon',
                tags: 'Stabilité, Core, Alta 2026',
                importance: '2-Moyenne',
                series: 3, valeur: 45, type: 'secs', repos: 30,
                frequence: 4,
                description: "Assis sur le ballon, trouvez votre équilibre et tenez de 30 à 60 secondes. 3 fois, 3 à 5 fois par semaine.",
                video: 'stability+ball+seated+balance'
            }
        ],
        plans: [
            {
                id: 'p-alta-2026',
                nom: 'Alta, février 2026',
                description: 'Feuille du 5 février 2026 : bassin, dos, plancher pelvien et équilibre.',
                goal: 5,
                exercices_ids: ['alta26-bascules', 'alta26-extension', 'alta26-huit', 'alta26-kegel', 'alta26-equilibre']
            }
        ],
        // Les fiches de la clinique St-Luc, sous leur vrai titre
        renames: [
            { from: { nom: 'Mobilité Thoracique (PDF 1)' }, to: { nom: 'Thoracique : renforcement et stabilité' } },
            { from: { nom: 'Stabilité Épaules (PDF 2)' }, to: { nom: 'Renforcement thoraco-scapulaire' } },
            { from: { nom: 'Posture & Équilibre (PDF 3)' }, to: { nom: 'Renforcement postural' } }
        ]
    }
];

/** Applique les nouveautés du contenu de départ et mémorise la version atteinte. */
function upgradeSeedData(data) {
    const avant = parseInt(localStorage.getItem(STORE_KEYS.seedVersion) || '0', 10) || 0;
    const r = applySeedUpdates(data, SEED_UPDATES, avant);
    if (r.version !== avant) {
        localStorage.setItem(STORE_KEYS.seedVersion, String(r.version));
    }
    return r;
}


        let activeWorkoutTimerInterval = null;
        let isWorkoutTimerPaused = false;
        let isRestTimerPaused = false;
        let currentTab = 'today';

        let activeTagFilters = {
            exercices: null, // null means "Tous"
            quick: null,
            modalAdd: null
        };

        // Variables pour la séance en cours

        const WorkoutStrategies = {
            reps: {
                getTargetText: (ex) => {
                    let t = `${ex.series} x ${ex.valeur} reps`;
                    if (ex.unilateral) t += " par côté";
                    return t;
                },
                setupActiveTimer: () => {},
                startTimer: () => {}
            },
            secs: {
                getTargetText: (ex) => {
                    let t = `${ex.series} x ${ex.valeur} secs`;
                    if (ex.unilateral) t += " par côté";
                    return t;
                },
                setupActiveTimer: (ex, activeTimerSection, phaseEl, btnStartTimer, btnPauseTimer) => {
                    activeTimerSection.style.display = 'flex';
                    isWorkoutTimerPaused = false;
                    btnPauseTimer.style.display = 'none';
                    btnPauseTimer.innerHTML = 'Pause';
                    btnPauseTimer.classList.remove('active-timer');
                    document.getElementById('workout-active-timer').textContent = ex.valeur;
                    phaseEl.textContent = "Maintenir";
                    btnStartTimer.style.display = 'block';
                    document.getElementById('active-timer-circle').style.transition = 'none';
                    document.getElementById('active-timer-circle').style.strokeDashoffset = '0';
                    document.getElementById('active-timer-circle').style.stroke = 'var(--accent-color)';
                    document.getElementById('active-timer-circle').classList.remove('active-timer-glow-red', 'active-timer-glow-green');
                },
                startTimer: (ex, timerEl, phaseEl, circleEl, btnPause, circumference, onFinish) => {
                    let timeRemaining = parseInt(ex.valeur);
                    circleEl.style.transition = 'stroke-dashoffset 1s linear';
                    phaseEl.textContent = "Maintenir";
                    circleEl.classList.add('active-timer-glow-red');
                    playBeep(400, 0.2);
                    activeWorkoutTimerInterval = setInterval(() => {
                        if (isWorkoutTimerPaused) {
                            circleEl.style.transition = 'none';
                            return;
                        } else {
                            circleEl.style.transition = 'stroke-dashoffset 1s linear';
                        }
                        timeRemaining--;
                        timerEl.textContent = timeRemaining;
                        const progress = ((ex.valeur - timeRemaining) / ex.valeur);
                        circleEl.style.strokeDashoffset = circumference * progress;
                        if (timeRemaining > 0 && timeRemaining <= 3) playBeep(600, 0.1);
                        if (timeRemaining <= 0) {
                            clearInterval(activeWorkoutTimerInterval);
                            playBeep(800, 0.5);
                            phaseEl.textContent = "Terminé";
                            btnPause.style.display = 'none';
                            circleEl.classList.remove('active-timer-glow-red');
                            circleEl.style.transition = 'none';
                            circleEl.style.strokeDashoffset = circumference;
                            if (onFinish) onFinish();
                        }
                    }, 1000);
                }
            },
            kegel: {
                getTargetText: (ex) => {
                    return `${ex.series} x ${ex.valeur} cycles (C:${ex.kegel_on || 5}s / R:${ex.kegel_off || 5}s)`;
                },
                setupActiveTimer: (ex, activeTimerSection, phaseEl, btnStartTimer, btnPauseTimer) => {
                    activeTimerSection.style.display = 'flex';
                    isWorkoutTimerPaused = false;
                    btnPauseTimer.style.display = 'none';
                    btnPauseTimer.innerHTML = 'Pause';
                    btnPauseTimer.classList.remove('active-timer');
                    document.getElementById('workout-active-timer').textContent = ex.valeur;
                    phaseEl.textContent = "Prêt";
                    btnStartTimer.style.display = 'block';
                    document.getElementById('active-timer-circle').style.transition = 'none';
                    document.getElementById('active-timer-circle').style.strokeDashoffset = '0';
                    document.getElementById('active-timer-circle').style.stroke = 'var(--accent-color)';
                    document.getElementById('active-timer-circle').classList.remove('active-timer-glow-red', 'active-timer-glow-green');
                },
                startTimer: (ex, timerEl, phaseEl, circleEl, btnPause, circumference, onFinish) => {
                    const tOn = parseInt(ex.kegel_on || 5);
                    const tOff = parseInt(ex.kegel_off || 5);
                    const totalCycles = parseInt(ex.valeur);
                    let currentCycle = 1;
                    let isContracting = true;
                    let phaseTimeLeft = tOn;

                    timerEl.textContent = currentCycle;
                    phaseEl.textContent = `Contracter (1/${totalCycles})`;
                    circleEl.classList.remove('active-timer-glow-green');
                    circleEl.classList.add('active-timer-glow-red');
                    playBeep(600, 0.3);

                    activeWorkoutTimerInterval = setInterval(() => {
                        if (isWorkoutTimerPaused) return;
                        phaseTimeLeft--;
                        if (phaseTimeLeft <= 0) {
                            isContracting = !isContracting;
                            if (isContracting) {
                                currentCycle++;
                                if (currentCycle > totalCycles) {
                                    clearInterval(activeWorkoutTimerInterval);
                                    playBeep(800, 0.5);
                                    phaseEl.textContent = "Terminé";
                                    btnPause.style.display = 'none';
                                    circleEl.classList.remove('active-timer-glow-green', 'active-timer-glow-red');
                                    circleEl.style.strokeDashoffset = circumference;
                                    if (onFinish) onFinish();
                                    return;
                                }
                                phaseTimeLeft = tOn;
                                timerEl.textContent = currentCycle;
                                phaseEl.textContent = `Contracter (${currentCycle}/${totalCycles})`;
                                circleEl.classList.remove('active-timer-glow-green');
                                circleEl.classList.add('active-timer-glow-red');
                                playBeep(600, 0.3);
                            } else {
                                phaseTimeLeft = tOff;
                                phaseEl.textContent = "Relâcher";
                                circleEl.classList.remove('active-timer-glow-red');
                                circleEl.classList.add('active-timer-glow-green');
                                playBeep(400, 0.1);
                            }
                        }
                    }, 1000);
                }
            },
            poids: {
                getTargetText: (ex) => {
                    let t = `${ex.series} x ${ex.valeur} reps @ ${ex.poids || 0}kg`;
                    if (ex.unilateral) t += " par côté";
                    return t;
                },
                setupActiveTimer: () => {},
                startTimer: () => {}
            },
            distance: {
                getTargetText: (ex) => {
                    let t = `${ex.series} x ${ex.valeur} km`;
                    if (ex.unilateral) t += " par côté";
                    return t;
                },
                setupActiveTimer: () => {},
                startTimer: () => {}
            }
        };

        let currentWorkout = {
            planId: null,
            exercices: [],
            currentExIndex: 0,
            currentSet: 0,
            isResting: false,
            restInterval: null
        };

        let soundEnabled = true;

        function toggleSoundPref() {
            const checkbox = document.getElementById('toggle-sound');
            soundEnabled = checkbox.checked;
            localStorage.setItem('fitness_sound_pref', soundEnabled ? '1' : '0');
            updateToggleUI();

            // Jouer un petit son de test si on active
            if (soundEnabled) {
                playBeep(600, 0.1, 'triangle');
            }
        }

        function updateToggleUI() {
            const slider = document.getElementById('toggle-slider');
            const knob = document.getElementById('toggle-knob');
            if (soundEnabled) {
                slider.style.backgroundColor = 'var(--accent-color)';
                slider.style.borderColor = 'var(--accent-color)';
                knob.style.backgroundColor = 'var(--on-accent)';
                knob.style.transform = 'translateX(20px)';
            } else {
                slider.style.backgroundColor = 'var(--surface-hover)';
                slider.style.borderColor = 'var(--border-color)';
                knob.style.backgroundColor = 'var(--text-secondary)';
                knob.style.transform = 'translateX(0)';
            }
        }

        // Initialisation
        async function init() {
            showLoader();

            // Load Preferences
            const savedSoundPref = localStorage.getItem('fitness_sound_pref');
            if (savedSoundPref !== null) {
                soundEnabled = savedSoundPref === '1';
            }
            document.getElementById('toggle-sound').checked = soundEnabled;
            updateToggleUI();

            // Load URL if previously saved
            const savedUrl = localStorage.getItem('sync_url');
            if (savedUrl) {
                document.getElementById('api-url').value = savedUrl;
            }

            // Load Data
            const savedData = localStorage.getItem('fitness_data');
            if (savedData) {
                try {
                    db = JSON.parse(savedData);
                    const maj = upgradeSeedData(db);
                    if (maj.added || maj.renamed) {
                        db = maj.data;
                        writeJSON(STORE_KEYS.data, db);
                    }
                    // Pre-parse tags into arrays for performance
                    db.exercices.forEach(ex => {
                        ex.tagsArray = (ex.tags || '').split(',').map(t => t.trim()).filter(t => t !== '');
                    });
                    renderPlans(db.plans);
                    renderExercices(db.exercices);
                    hideError();
                } catch (e) {
                    showError("Erreur lors de la lecture des données locales. Veuillez re-synchroniser.");
                }
            } else {
                // Initial state - load default data
                try {
                    db = upgradeSeedData(structuredClone(DEFAULT_DATA)).data;
                    // Pre-parse tags into arrays for performance
                    db.exercices.forEach(ex => {
                        ex.tagsArray = (ex.tags || '').split(',').map(t => t.trim()).filter(t => t !== '');
                    });
                    localStorage.setItem('fitness_data', JSON.stringify(db));
                    renderPlans(db.plans);
                    renderExercices(db.exercices);
                    hideError();
                } catch (e) {
                    showError("Erreur lors du chargement des données par défaut.");
                }
            }

            initCoach();
            switchTab('today');
            hideLoader();
            if (typeof initGithubSync === 'function') initGithubSync();
        }

        function updateStatusUI() {
            const statusDiv = document.getElementById('sync-status');
            const lastSync = localStorage.getItem('last_sync');
            if (lastSync) {
                const date = new Date(parseInt(lastSync));
                statusDiv.innerHTML = `Données disponibles hors connexion<br>Dernière synchronisation : ${date.toLocaleString('fr-FR')}`;
            } else {
                statusDiv.innerHTML = `Aucune donnée n'est actuellement sauvegardée sur cet appareil.`;
            }
        }

        // Navigation
        function switchTab(tab) {
            triggerHaptic();
            currentTab = tab;
            // La séance libre est rattachée à l'onglet Programmes
            const navTab = tab === 'quick-workout' ? 'plans' : tab;
            document.querySelectorAll('.nav-item').forEach(el => {
                el.classList.toggle('active', el.dataset.tab === navTab);
            });

            document.querySelectorAll('.section').forEach(el => el.classList.remove('active'));

            const section = document.getElementById(`${tab}-section`);
            if (section) {
                section.classList.add('active');
            } else {
                console.warn(`Section not found for tab: ${tab}`);
            }


            const searchContainer = document.getElementById('search-container');
            if (searchContainer) {
                searchContainer.style.display = (tab === 'settings' || tab === 'stats') ? 'none' : 'flex';
            }
            // L'accueil a son propre en-tête
            const mainHeader = document.getElementById('main-header');
            if (mainHeader) mainHeader.style.display = (tab === 'today' || tab === 'settings') ? 'none' : '';
            window.scrollTo(0, 0);
            document.getElementById('search-input').value = '';
            document.getElementById('clear-search-btn').classList.remove('visible');

            // Reset views
            if (tab === 'today') renderToday();
            else if (tab === 'plans') renderPlans(db.plans);
            else if (tab === 'exercices') {
                renderTagsFilter('exercices-tags-container', db.exercices, 'exercices');
                handleSearch();
            }
            else if (tab === 'stats') renderStats();
            else if (tab === 'settings') updateStatusUI();
            else if (tab === 'quick-workout') {
                renderTagsFilter('quick-tags-container', db.exercices, 'quick');
                handleSearch();
            }
        }

        function extractUniqueTags(exercicesData) {
            const tagSet = new Set();
            exercicesData.forEach(ex => {
                if (ex.tagsArray) {
                    ex.tagsArray.forEach(t => tagSet.add(t));
                } else if (ex.tags) {
                    ex.tags.split(',').forEach(t => {
                        const trimmed = t.trim();
                        if (trimmed) tagSet.add(trimmed);
                    });
                }
            });
            return Array.from(tagSet).sort();
        }

        function renderTagsFilter(containerId, dataArray, filterContext) {
            const container = document.getElementById(containerId);
            if (!container) return;
            container.innerHTML = '';

            const tags = extractUniqueTags(dataArray);
            if (tags.length === 0) {
                container.style.display = 'none';
                return;
            }
            container.style.display = 'flex';

            // Button "Tous"
            const btnTous = document.createElement('button');
            btnTous.className = `filter-tag ${activeTagFilters[filterContext] === null ? 'active' : ''}`;
            btnTous.textContent = 'Tous';
            btnTous.onclick = () => {
                triggerHaptic();
                activeTagFilters[filterContext] = null;
                renderTagsFilter(containerId, dataArray, filterContext); // re-render to update active classes
                if(filterContext === 'modalAdd') handleModalSearch(); else handleSearch();
            };
            container.appendChild(btnTous);

            tags.forEach(tag => {
                const btn = document.createElement('button');
                btn.className = `filter-tag ${activeTagFilters[filterContext] === tag ? 'active' : ''}`;
                btn.textContent = tag;
                btn.onclick = () => {
                    triggerHaptic();
                    activeTagFilters[filterContext] = tag;
                    renderTagsFilter(containerId, dataArray, filterContext);
                    if(filterContext === 'modalAdd') handleModalSearch(); else handleSearch();
                };
                container.appendChild(btn);
            });
        }

        // --- Séance rapide (On the fly) ---
        let selectedQuickExercices = new Set();
        let webSuggestions = [];
        let searchTimeout = null;

        function openQuickWorkoutSetup() {
            selectedQuickExercices = new Set();
            webSuggestions = [];
            document.getElementById('web-suggestions-container').style.display = 'none';
            document.getElementById('web-exercices-grid').innerHTML = '';
            switchTab('quick-workout');
        }

        function toggleQuickExercice(exId) {
            triggerHaptic();
            if (selectedQuickExercices.has(exId)) {
                selectedQuickExercices.delete(exId);
            } else {
                selectedQuickExercices.add(exId);
            }
            updateQuickWorkoutUI();
        }

        function updateQuickWorkoutUI() {
            const btn = document.getElementById('btn-start-quick');
            const btnSet = document.getElementById('btn-settings-quick');
            const countSpan = document.getElementById('quick-count');
            countSpan.textContent = selectedQuickExercices.size;

            if (selectedQuickExercices.size > 0) {
                btn.disabled = false;
                btn.style.opacity = '1';
                btnSet.disabled = false;
                btnSet.style.opacity = '1';
            } else {
                btn.disabled = true;
                btn.style.opacity = '0.5';
                btnSet.disabled = true;
                btnSet.style.opacity = '0.5';
            }

            // Update card styling
            document.querySelectorAll('.quick-ex-card').forEach(card => {
                const exId = card.dataset.id;
                if (selectedQuickExercices.has(exId)) {
                    card.style.borderColor = 'var(--accent-color)';
                    card.style.boxShadow = '0 0 10px var(--accent-dark)';
                    card.querySelector('.check-circle').style.backgroundColor = 'var(--accent-color)';
                    card.querySelector('.check-circle').innerHTML = '✓';
                } else {
                    card.style.borderColor = 'var(--border-color)';
                    card.style.boxShadow = 'none';
                    card.querySelector('.check-circle').style.backgroundColor = 'transparent';
                    card.querySelector('.check-circle').innerHTML = '';
                }
            });
        }

        function renderQuickWorkoutExercices(exercicesToRender) {
            const grid = document.getElementById('quick-exercices-grid');
            grid.innerHTML = '';

            exercicesToRender.forEach(ex => {
                const imgUrl = getExImage(ex);
                const isSelected = selectedQuickExercices.has(ex.id);

                const card = document.createElement('div');
                card.className = 'card quick-ex-card';
                card.dataset.id = ex.id;
                card.style.flexDirection = 'row';
                card.style.alignItems = 'center';
                card.style.padding = '10px';
                card.style.gap = '15px';
                if (isSelected) {
                    card.style.borderColor = 'var(--accent-color)';
                    card.style.boxShadow = '0 0 10px var(--accent-dark)';
                }

                card.onclick = () => toggleQuickExercice(ex.id);

                const checkBg = isSelected ? 'var(--accent-color)' : 'transparent';
                const checkTxt = isSelected ? '✓' : '';

                let titleTags = ex.equipement ? ` <span class="tag" style="background:var(--wash); font-size:0.6rem;">${escapeHtml(ex.equipement)}</span>` : '';
                card.innerHTML = `
                    <div class="check-circle" style="width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--accent-color); background-color: ${checkBg}; display: flex; align-items: center; justify-content: center; color: black; font-weight: bold; flex-shrink: 0;">${checkTxt}</div>
                    <img src="${imgUrl}" alt="${ex.nom}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px; flex-shrink: 0;" loading="lazy">
                    <div style="flex-grow: 1; overflow: hidden;">
                        <div class="card-title" style="margin-bottom: 2px; font-size: 1rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${ex.nom}${titleTags}</div>
                        <div style="color: var(--text-secondary); font-size: 0.8rem;">${ex.series || 3}x${ex.valeur || 10}${ex.unilateral ? ' par côté' : ''} | ${ex.repos || 60}s</div>
                    </div>
                `;
                grid.appendChild(card);
            });
            updateQuickWorkoutUI();
        }

        function toggleWebExercice(exId) {
            // Find in webSuggestions
            const ex = webSuggestions.find(w => w.id === exId);
            if (!ex) return;

            // Save to local DB if not exists
            if (!db.exercices.some(e => String(e.id) === String(ex.id))) {
                db.exercices.push(ex);
                localStorage.setItem('fitness_data', JSON.stringify(db));
            }

            // Now it acts like a normal quick exercice
            toggleQuickExercice(ex.id);

            handleSearch();

            renderWebSuggestions(webSuggestions); // Re-render to update checkmark
        }

        let quickWorkoutDefaults = { series: 3, reps: 10, repos: 60 };

        function openQuickWorkoutSettings() {
            triggerHaptic();
            document.getElementById('quick-set-series').value = quickWorkoutDefaults.series;
            document.getElementById('quick-set-reps').value = quickWorkoutDefaults.reps;
            document.getElementById('quick-set-repos').value = quickWorkoutDefaults.repos;
            document.getElementById('modal-quick-settings').classList.add('active');
        }

        function closeQuickWorkoutSettings(event) {
            if (event && event.target !== document.getElementById('modal-quick-settings') && event.target.className !== 'close-btn') {
                return;
            }
            triggerHaptic();
            document.getElementById('modal-quick-settings').classList.remove('active');
        }

        function saveQuickWorkoutSettings() {
            triggerHaptic();
            quickWorkoutDefaults.series = parseInt(document.getElementById('quick-set-series').value) || 3;
            quickWorkoutDefaults.reps = parseInt(document.getElementById('quick-set-reps').value) || 10;
            quickWorkoutDefaults.repos = parseInt(document.getElementById('quick-set-repos').value) || 60;

            // Appliquer aux exercices locaux (uniquement les exercices de base/web qui n'ont pas encore été modifiés)
            // On le fait dans l'objet global pour que ça s'affiche bien
            db.exercices.forEach(ex => {
                if (selectedQuickExercices.has(ex.id)) {
                    ex.series = quickWorkoutDefaults.series;
                    if (ex.type === 'reps' || !ex.type) {
                        ex.valeur = quickWorkoutDefaults.reps;
                        ex.type = 'reps';
                    }
                    ex.repos = quickWorkoutDefaults.repos;
                }
            });
            localStorage.setItem('fitness_data', JSON.stringify(db));

            handleSearch();

            closeQuickWorkoutSettings();
            showSuccess("Paramètres appliqués aux exercices sélectionnés.");
        }

        function startQuickWorkout() {
            triggerHaptic();
            if (selectedQuickExercices.size === 0) return;

            // Create a fake plan object
            const quickPlan = {
                id: 'quick_' + Date.now(),
                nom: 'Séance Rapide',
                description: 'Entraînement à la volée',
                exercices_ids: [...selectedQuickExercices]
            };

            startWorkout(quickPlan);
        }

        // --- Suggestions issues du catalogue local ---
        // L'endpoint `wger.de/api/v2/exercise/search/` utilisé jusqu'ici a été
        // retiré de l'API (404) : la recherche ne renvoyait plus jamais rien.
        // On interroge désormais le catalogue téléchargé, ce qui fonctionne
        // aussi hors connexion et instantanément (voir js/catalogue.js).
        function searchWebAPI(query) {
            const container = document.getElementById('web-suggestions-container');

            if (!query || query.trim().length < 3 || !catalogueIsReady()) {
                container.style.display = 'none';
                return;
            }

            container.style.display = 'block';
            document.getElementById('web-loading').style.display = 'none';
            document.getElementById('web-exercices-grid').innerHTML = '';

            // Ne pas re-proposer ce que la bibliothèque contient déjà.
            const connus = new Set(db.exercices.map(e => normalizeText(e.nom)));
            const trouves = searchCatalogue(catalogueEntries(), { query: query }, 12)
                .filter(entry => !connus.has(normalizeText(catalogueName(entry))))
                .slice(0, 6);

            webSuggestions = trouves.map(catalogueToExercise);

            if (webSuggestions.length > 0) {
                renderWebSuggestions(webSuggestions);
            } else {
                document.getElementById('web-exercices-grid').innerHTML =
                    '<div style="color:var(--text-secondary); font-size:0.9rem;">Aucune suggestion dans le catalogue.</div>';
            }
        }

        function renderWebSuggestions(suggestions) {
            const grid = document.getElementById('web-exercices-grid');
            grid.innerHTML = '';

            const localIds = new Set(db.exercices.map(e => String(e.id)));

            suggestions.forEach(ex => {
                // Skip if already in local db to avoid duplicates
                if (localIds.has(String(ex.id))) return;

                const imgUrl = getExImage(ex);
                const isSelected = selectedQuickExercices.has(ex.id);

                const card = document.createElement('div');
                card.className = 'card quick-ex-card';
                card.dataset.id = ex.id;
                card.style.flexDirection = 'row';
                card.style.alignItems = 'center';
                card.style.padding = '10px';
                card.style.gap = '15px';
                if (isSelected) {
                    card.style.borderColor = 'var(--accent-color)';
                    card.style.boxShadow = '0 0 10px var(--accent-dark)';
                }

                card.onclick = () => toggleWebExercice(ex.id);

                const checkBg = isSelected ? 'var(--accent-color)' : 'transparent';
                const checkTxt = isSelected ? '✓' : '';

                card.innerHTML = `
                    <div class="check-circle" style="width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--accent-color); background-color: ${checkBg}; display: flex; align-items: center; justify-content: center; color: black; font-weight: bold; flex-shrink: 0;">${checkTxt}</div>
                    <img src="${imgUrl}" alt="${ex.nom}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px; flex-shrink: 0;" loading="lazy">
                    <div style="flex-grow: 1; overflow: hidden;">
                        <div class="card-title" style="margin-bottom: 2px; font-size: 1rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${ex.nom} <span class="tag" style="background:var(--accent-wash); color:var(--accent); font-size:0.6rem;">🌐 WEB</span></div>
                        <div style="color: var(--text-secondary); font-size: 0.8rem;">${ex.series}x${ex.valeur} | ${ex.repos}s</div>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        // Render Plans (Programmes)
        const PLAY_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"></path></svg>';
        const CHEVRON = '<svg class="ledger-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>';

        function emptyStateHTML(titre, texte) {
            return `
                <div class="empty-state">
                    <h3>${titre}</h3>
                    <p>${texte}</p>
                    <button onclick="switchTab('settings')" class="btn-action">Ouvrir les réglages</button>
                </div>`;
        }

        /**
         * Programmes, rangés comme dans un carnet : d'abord les programmes
         * prescrits, puis la semaine type (lundi → dimanche).
         */
        function renderPlans(plansToRender) {
            const grid = document.getElementById('plans-grid');
            grid.innerHTML = '';

            if (plansToRender.length === 0) {
                grid.innerHTML = emptyStateHTML('Aucun programme',
                    "Créez un programme, ou importez les vôtres depuis Google Sheets dans les réglages.");
                return;
            }

            let history = {};
            try {
                history = JSON.parse(localStorage.getItem('fitness_history') || '{}');
            } catch (e) {
                console.error("Erreur lors de la lecture de l'historique:", e);
            }

            const exercisesMap = new Map(db.exercices.map(ex => [String(ex.id), ex]));
            const derniers = typeof lastDoneByPlan === 'function' ? lastDoneByPlan(readSessions()) : {};
            const jourDe = (plan) => {
                if (typeof planForWeekday !== 'function') return -1;
                for (let j = 0; j < 7; j++) if (planForWeekday([plan], j)) return j;
                return -1;
            };
            const aujourdHui = new Date().getDay();

            const prescrits = [];
            const semaine = [];
            plansToRender.forEach(plan => {
                const j = jourDe(plan);
                if (j < 0) prescrits.push(plan);
                else semaine.push({ plan, j });
            });
            // Lundi d'abord
            semaine.sort((x, y) => ((x.j + 6) % 7) - ((y.j + 6) % 7));

            const ligne = (plan, estAujourdhui) => {
                const exos = (plan.exercices_ids || []).map(id => exercisesMap.get(String(id))).filter(Boolean);
                const completedCount = history[plan.id] || 0;
                const duree = typeof estimateWorkoutDuration === 'function' ? formatEstimate(estimateWorkoutDuration(exos)) : '';
                const derniere = derniers[String(plan.id)];
                const quand = derniere ? `fait ${relativeDay(derniere.toISOString())}` : 'pas encore fait';
                const meta = [duree, `${exos.length} exercice${exos.length > 1 ? 's' : ''}`,
                    quand + (completedCount > 1 ? ` (${completedCount} fois)` : '')].filter(Boolean);

                const row = document.createElement('div');
                row.className = 'ledger-row plan-row';
                row.tabIndex = 0;
                row.setAttribute('aria-label', `Voir le programme ${plan.nom}`);
                row.onclick = () => openPlanDetails(plan);
                row.onkeydown = (e) => {
                    if (e.target === row && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        openPlanDetails(plan);
                    }
                };
                row.innerHTML = `
                    <div class="ledger-body">
                        <div class="ledger-name">${escapeHtml(plan.nom)}${estAujourdhui ? ' <span class="tag" style="color: var(--accent); background: var(--accent-wash);">aujourd\'hui</span>' : ''}</div>
                        ${plan.description ? `<div class="ledger-meta">${escapeHtml(plan.description)}</div>` : ''}
                        <div class="ledger-meta">${meta.map(escapeHtml).join('<span class="sep">·</span>')}</div>
                    </div>`;
                const play = document.createElement('button');
                play.type = 'button';
                play.className = 'plan-play';
                play.setAttribute('aria-label', `Commencer ${plan.nom}`);
                play.innerHTML = PLAY_ICON;
                play.onclick = (e) => {
                    e.stopPropagation();
                    startWorkout(plan);
                };
                row.appendChild(play);
                return row;
            };

            const groupe = (titre, sousTitre, lignes) => {
                if (!lignes.length) return;
                const h = document.createElement('h2');
                h.className = 'ledger-title';
                h.innerHTML = `<span>${titre}</span><small>${sousTitre}</small>`;
                const box = document.createElement('div');
                box.className = 'ledger';
                lignes.forEach(l => box.appendChild(l));
                grid.appendChild(h);
                grid.appendChild(box);
            };

            groupe('Mes programmes', '', prescrits.map(p => ligne(p, false)));
            groupe('Ma semaine', 'un programme par jour', semaine.map(({ plan, j }) => ligne(plan, j === aujourdHui)));
        }

        /** Bibliothèque : une ligne par exercice, avec sa prescription. */
        function renderExercices(exercicesToRender) {
            const grid = document.getElementById('exercices-grid');
            grid.innerHTML = '';

            const compteur = document.getElementById('exercices-count');
            if (compteur) {
                const total = db.exercices.length;
                compteur.textContent = exercicesToRender.length === total
                    ? `${total} exercice${total > 1 ? 's' : ''} dans votre carnet`
                    : `${exercicesToRender.length} sur ${total}`;
            }

            if (exercicesToRender.length === 0) {
                grid.innerHTML = emptyStateHTML('Aucun exercice trouvé',
                    'Essayez un autre mot, ou ajoutez un exercice.');
                return;
            }

            const box = document.createElement('div');
            box.className = 'ledger';
            exercicesToRender.forEach(ex => {
                const tags = ex.tagsArray || (ex.tags || '').split(',').map(t => t.trim()).filter(t => t !== '');
                const meta = tags.slice();
                if (ex.equipement) meta.push(ex.equipement);

                const row = document.createElement('div');
                row.className = 'ledger-row ex-row';
                row.tabIndex = 0;
                row.setAttribute('role', 'button');
                row.onclick = () => openExerciceDetails(ex);
                row.onkeydown = (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openExerciceDetails(ex);
                    }
                };
                row.innerHTML = `
                    <div class="ledger-body">
                        <div class="ledger-name">${escapeHtml(ex.nom)}</div>
                        <div class="rx">${rxHtml(ex)}</div>
                        ${meta.length ? `<div class="ledger-meta">${meta.map(escapeHtml).join('<span class="sep">·</span>')}</div>` : ''}
                    </div>
                    ${CHEVRON}`;
                box.appendChild(row);
            });
            grid.appendChild(box);
        }

        // Settings / Sync Logic
        async function syncData() {
            triggerHaptic();
            const urlInput = document.getElementById('api-url');
            const url = urlInput.value.trim();

            if (!url) {
                showError("Veuillez entrer une URL valide.");
                urlInput.classList.add('input-error');
                setTimeout(() => urlInput.classList.remove('input-error'), 500);
                urlInput.focus();
                return;
            }

            showLoader();
            hideError();
            hideSuccess();

            const syncBtn = document.getElementById('btn-sync');
            const originalBtnText = syncBtn.innerHTML;
            syncBtn.innerHTML = 'Chargement…';
            syncBtn.disabled = true;
            syncBtn.style.opacity = '0.7';

            try {
                const response = await fetch(url);
                if (!response.ok) throw new Error("Erreur réseau");

                const rawData = await response.json();

                // Allow "exercices" or "exercises"
                const exData = rawData.exercices || rawData.exercises;

                if (!exData || !rawData.plans) {
                    throw new Error("Format de données invalide reçu de l'API.");
                }

                // Format the API data to match the app's internal structure
                const formattedExercices = exData.map(ex => {
                    let type = ex.type || "";
                    const nomLower = (ex.n || "").toLowerCase();

                    // Auto-correction du type pour les exercices isométriques si manquant ou erroné
                    if ((!type || type === 'reps') && (nomLower.includes('planche') || nomLower.includes('plank') || nomLower.includes('gainage') || nomLower.includes('isométrie') || nomLower.includes('isometrique') || nomLower.includes('chaise') || nomLower.includes('l-sit'))) {
                        type = 'secs';
                    }

                    return {
                        id: String(ex.id),
                        nom: ex.n || "",
                        tags: ex.t || "",
                        importance: ex.imp || "",
                        series: ex.sets || 0,
                        valeur: ex.val || 0,
                        type: type,
                        repos: ex.rest || 0,
                        description: ex.d || "",
                        video: ex.v || "",
                        image: ex.image || ex.img || ex.url_image || "",
                        frequence: ex.frequence || 0,
                        equipement: ex.eq || ex.equipement || "",
                        unilateral: ex.uni || ex.unilateral ? true : false,
                        kegel_on: ex.kegel_on || 5,
                        kegel_off: ex.kegel_off || 5,
                        tagsArray: (ex.t || "").split(',').map(t => t.trim()).filter(t => t !== '')
                    };
                });

                const formattedPlans = rawData.plans.map(p => ({
                    id: String(p.id),
                    nom: p.nom || "",
                    description: p.description || "",
                    goal: p.goal || 0,
                    exercices_ids: (p.exercices_ids || []).map(String)
                }));

                const donneesSync = {
                    exercices: formattedExercices,
                    plans: formattedPlans
                };

                // Fusion ou remplacement : l'utilisateur décide, ses créations
                // locales ne disparaissent plus sans prévenir.
                if (!coachApplySyncedData(donneesSync)) {
                    showSuccess("Synchronisation annulée.");
                    return;
                }

                if (!coachSaveDb()) return;
                localStorage.setItem('sync_url', url);
                localStorage.setItem('last_sync', Date.now().toString());

                // Update UI
                coachRefreshLibrary();
                updateStatusUI();
                updateStorageInfo();
                showSuccess("Synchronisation terminée. Les données sont disponibles hors connexion.");

            } catch (err) {
                console.error(err);
                showError("Échec de la synchronisation. Vérifiez l'URL et votre connexion internet.");
            } finally {
                hideLoader();
                syncBtn.innerHTML = originalBtnText;
                syncBtn.disabled = false;
                syncBtn.style.opacity = '1';
            }
        }


        // Conservé pour compatibilité : l'export inclut désormais l'historique
        // et le journal de performance (voir exportBackup dans js/coach.js).
        function exportDataJSON() {
            exportBackup();
        }

        function clearData() {
            coachClearData();
        }

        // Search & Filter logic
        function clearSearch() {
            triggerHaptic();
            const searchInput = document.getElementById('search-input');
            searchInput.value = '';
            searchInput.focus();
            handleSearch();
        }

        function handleSearch() {
            const inputEl = document.getElementById('search-input');
            const query = inputEl.value.toLowerCase();
            const clearBtn = document.getElementById('clear-search-btn');

            if (query.length > 0) {
                clearBtn.classList.add('visible');
            } else {
                clearBtn.classList.remove('visible');
            }

            if (currentTab === 'plans') {
                const filtered = db.plans.filter(p =>
                    p.nom.toLowerCase().includes(query) ||
                    p.description.toLowerCase().includes(query)
                );
                renderPlans(filtered);
            } else if (currentTab === 'exercices') {
                const activeTag = activeTagFilters['exercices'];
                const filtered = db.exercices.filter(e => {
                    const matchesQuery = (e.nom && e.nom.toLowerCase().includes(query)) ||
                                         (e.description && e.description.toLowerCase().includes(query)) ||
                                         (e.tags && e.tags.toLowerCase().includes(query));
                    const matchesTag = activeTag ? (e.tagsArray && e.tagsArray.includes(activeTag)) : true;
                    return matchesQuery && matchesTag;
                });
                renderExercices(filtered);
            } else if (currentTab === 'quick-workout') {
                const activeTag = activeTagFilters['quick'];
                const filtered = db.exercices.filter(e => {
                    const matchesQuery = (e.nom && e.nom.toLowerCase().includes(query)) ||
                                         (e.description && e.description.toLowerCase().includes(query)) ||
                                         (e.tags && e.tags.toLowerCase().includes(query));
                    const matchesTag = activeTag ? (e.tagsArray && e.tagsArray.includes(activeTag)) : true;
                    return matchesQuery && matchesTag;
                });
                renderQuickWorkoutExercices(filtered);

                // Le catalogue est local : plus besoin d'attendre le réseau.
                clearTimeout(searchTimeout);
                if (query.trim().length >= 3) {
                    searchWebAPI(query);
                } else {
                    document.getElementById('web-suggestions-container').style.display = 'none';
                    webSuggestions = [];
                }
            }
        }


        // Current Plan global variable for calendar export and temp edit
        let currentViewedPlan = null;
        let currentViewedPlanExercises = [];

        // Modal Logic
        function openPlanDetails(plan) {
            triggerHaptic();
            currentViewedPlan = plan;

            const exercisesMap = new Map(db.exercices.map(ex => [String(ex.id), ex]));

            // Create a deep clone of the exercises for this specific session preview/edit
            currentViewedPlanExercises = (plan.exercices_ids || []).map(id => {
                const e = exercisesMap.get(String(id));
                return e ? structuredClone(e) : null;
            }).filter(e => e);

            document.getElementById('modal-title').textContent = plan.nom;
            const duree = typeof estimateWorkoutDuration === 'function' ? formatEstimate(estimateWorkoutDuration(currentViewedPlanExercises)) : '';
            document.getElementById('modal-meta').innerHTML = `<span class="tag">${plan.goal}×/sem.</span>` + (duree ? ` <span class="tag">${duree}</span>` : '');
            document.getElementById('modal-desc').textContent = plan.description;

            // Setup "Démarrer" button
            document.getElementById('btn-start-workout').onclick = () => {
                // Créer un "plan" temporaire contenant uniquement les IDs des exercices clonés modifiés.
                // startWorkout va relire db.exercices. Pour injecter nos modifs, nous appelons startWorkout différemment.
                startWorkout(plan, currentViewedPlanExercises);
            };

            renderPlanExercisesList();
            coachRenderPlanActions(plan);

            document.getElementById('modal').classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }

        function removeTempExercice(index) {
            triggerHaptic();
            currentViewedPlanExercises.splice(index, 1);
            renderPlanExercisesList();
        }

        function moveTempExercice(index, direction) {
            triggerHaptic();
            if (direction === -1 && index > 0) {
                // Move up
                const temp = currentViewedPlanExercises[index];
                currentViewedPlanExercises[index] = currentViewedPlanExercises[index - 1];
                currentViewedPlanExercises[index - 1] = temp;
                renderPlanExercisesList();
            } else if (direction === 1 && index < currentViewedPlanExercises.length - 1) {
                // Move down
                const temp = currentViewedPlanExercises[index];
                currentViewedPlanExercises[index] = currentViewedPlanExercises[index + 1];
                currentViewedPlanExercises[index + 1] = temp;
                renderPlanExercisesList();
            }
        }

        function openEditTempEx(index) {
            openEditExModal(currentViewedPlanExercises[index], 'temp', index);
        }

        function saveTempPlan() {
            triggerHaptic();
            if (currentViewedPlanExercises.length === 0) {
                alert("Impossible de sauvegarder un programme vide.");
                return;
            }

            const newPlanName = prompt("Entrez le nom de ce nouveau programme :", currentViewedPlan ? currentViewedPlan.nom + " (Modifié)" : "Nouveau Programme");
            if (!newPlanName) return;

            const newPlanIds = [];
            const exercisesMap = new Map(db.exercices.map(ex => [String(ex.id), ex]));

            // Pour chaque exercice, on regarde s'il a été modifié par rapport à la base
            currentViewedPlanExercises.forEach(ex => {
                const originalEx = exercisesMap.get(String(ex.id));
                let isModified = false;

                if (!originalEx) {
                    isModified = true; // C'est un exercice web ou inconnu qui a pu être ajouté
                } else {
                    if (ex.series !== originalEx.series ||
                        ex.valeur !== originalEx.valeur ||
                        ex.repos !== originalEx.repos ||
                        ex.poids !== originalEx.poids ||
                        ex.kegel_on !== originalEx.kegel_on ||
                        ex.kegel_off !== originalEx.kegel_off ||
                        ex.type !== originalEx.type) {
                        isModified = true;
                    }
                }

                if (isModified) {
                    // Créer une nouvelle variante dans db.exercices
                    const newExId = "custom_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
                    const newEx = structuredClone(ex);
                    newEx.id = newExId;

                    // Indiquer que c'est une variante dans le nom
                    if (!newEx.nom.includes("(Variante)")) {
                        newEx.nom = newEx.nom + " (Variante)";
                    }

                    db.exercices.push(newEx);
                    newPlanIds.push(newExId);
                } else {
                    // Réutiliser l'ID original
                    newPlanIds.push(ex.id);
                }
            });

            const newPlan = {
                id: "plan_" + Date.now(),
                nom: newPlanName,
                description: currentViewedPlan ? currentViewedPlan.description : "Programme personnalisé.",
                goal: currentViewedPlan ? currentViewedPlan.goal : 3,
                exercices_ids: newPlanIds
            };

            db.plans.push(newPlan);
            localStorage.setItem('fitness_data', JSON.stringify(db));

            // Rafraîchir l'interface
            handleSearch();

            closeModal(null);
            showSuccess("Programme sauvegardé avec succès !");
        }

        function renderPlanExercisesList() {
            const list = document.getElementById('modal-ex-list');
            list.innerHTML = '';

            const btn = (label, action, contenu, extra = '') =>
                `<button type="button" class="plan-ex-btn${extra}" onclick="${action}" aria-label="${label}" title="${label}">${contenu}</button>`;

            currentViewedPlanExercises.forEach((ex, index) => {
                const li = document.createElement('li');
                li.className = 'ex-item plan-ex';

                const monter = index > 0 ? btn('Monter', `moveTempExercice(${index}, -1)`, '↑') : '';
                const descendre = index < currentViewedPlanExercises.length - 1 ? btn('Descendre', `moveTempExercice(${index}, 1)`, '↓') : '';

                li.innerHTML = `
                    <span class="num">${index + 1}</span>
                    <div class="plan-ex-body">
                        <h4>${escapeHtml(ex.nom)}</h4>
                        <button type="button" class="rx plan-ex-rx" onclick="openEditTempEx(${index})" title="Régler pour cette séance">${rxHtml(ex)}</button>
                        <button type="button" class="btn-quiet plan-ex-adjust" onclick="openEditTempEx(${index})">Régler</button>
                        ${ex.description ? `<p class="plan-ex-desc">${escapeHtml(ex.description)}</p>` : ''}
                    </div>
                    <div class="plan-ex-tools">
                        ${monter}${descendre}
                        ${btn('Retirer de la séance', `removeTempExercice(${index})`, '×', ' is-remove')}
                    </div>
                `;
                list.appendChild(li);
            });

            // Add "+ Ajouter un exercice" button at the end
            const addBtnLi = document.createElement('li');
            addBtnLi.style.listStyle = 'none';
            addBtnLi.innerHTML = `<button class="btn-timer" style="width: 100%; border-style: dashed;" onclick="openAddExModal()">+ Ajouter un exercice</button>`;
            list.appendChild(addBtnLi);
        }


        function openExerciceDetails(ex) {
            triggerHaptic();
            document.getElementById('modal-ex-title').textContent = ex.nom;

            const tags = ex.tagsArray || (ex.tags || '').split(',').map(t => t.trim()).filter(t => t !== '');
            let tagsHTML = tags.map(t => `<span class="tag">${t}</span>`).join('');
            if (ex.equipement) {
                tagsHTML += `<span class="tag">${escapeHtml(ex.equipement)}</span>`;
            }
            document.getElementById('modal-ex-meta').innerHTML = tagsHTML;

            const imgContainer = document.getElementById('modal-ex-img-container');
            if (imgContainer) {
                imgContainer.innerHTML = hasOwnImage(ex)
                    ? `<img src="${escapeHtml(ex.image)}" alt="${escapeHtml(ex.nom)}" style="width: 100%; max-height: 260px; object-fit: contain; background: var(--inset); border-radius: 12px; margin-bottom: 16px;" loading="lazy">`
                    : '';
            }

            document.getElementById('modal-ex-series').innerHTML = rxHtml(ex);
            document.getElementById('modal-ex-repos').textContent = formatShortDuration(ex.repos);
            document.getElementById('modal-ex-desc').textContent = ex.description;

            const videoBtn = document.getElementById('modal-ex-video');
            if (ex.video) {
                videoBtn.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(ex.video)}`;
                videoBtn.style.display = 'inline-flex';
            } else {
                videoBtn.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(ex.nom)}`;
                videoBtn.style.display = 'inline-flex';
            }

            coachRenderExerciseExtras(ex);

            document.getElementById('modal-ex').classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        // ==========================================
        // MOTEUR DE SÉANCE D'ENTRAÎNEMENT (WORKOUT)
        // ==========================================


        // Mode Reps Manuelles
        let isInteractiveRepsModeActive = false;
        let currentInteractiveRepsCount = 0;

        function startWorkout(plan, preClonedExercises = null) {
            triggerHaptic();

            let exos;
            if (preClonedExercises) {
                // If we already have a modified clone array from the pre-session modal
                exos = structuredClone(preClonedExercises);
            } else {
                if (!plan.exercices_ids || plan.exercices_ids.length === 0) {
                    alert("Ce programme ne contient aucun exercice.");
                    return;
                }

                const exercisesMap = new Map(db.exercices.map(ex => [String(ex.id), ex]));

                // Récupérer et cloner les objets exercices pour permettre la modif à la volée
                exos = plan.exercices_ids.map(id => {
                    const e = exercisesMap.get(String(id));
                    // Utilisation de structuredClone pour une copie profonde plus efficace et sécurisée
                    return e ? structuredClone(e) : null;
                }).filter(e => e);
            }

            if (!exos || exos.length === 0) {
                alert("Erreur: aucun exercice valide dans ce programme.");
                return;
            }

            // Repartir de ce qui a réellement été réalisé la dernière fois
            exos = coachPrepareExercises(exos);

            // Initialiser l'état
            currentWorkout = {
                planId: plan.id,
                planNom: plan.nom,
                exercices: exos,
                currentExIndex: 0,
                currentSet: 0, // 0 means haven't done set 1 yet
                isResting: false,
                restInterval: null
            };

            coachOnWorkoutStart();

            // Cacher modale et afficher l'écran plein écran
            document.getElementById('modal').classList.remove('active');
            document.getElementById('workout-screen').style.display = 'flex';
            document.body.style.overflow = 'hidden';

            renderWorkoutStep();
        }

        function renderWorkoutStep() {
            // Nettoyage des timers actifs si existants
            if (activeWorkoutTimerInterval) {
                clearInterval(activeWorkoutTimerInterval);
                activeWorkoutTimerInterval = null;
            }

            const ex = currentWorkout.exercices[currentWorkout.currentExIndex];

            // Auto-correction : si c'est une planche mais que le type a été mal importé
            const nomExLower = ex.nom ? ex.nom.toLowerCase() : "";
            if (nomExLower.includes('planche') || nomExLower.includes('plank') || nomExLower.includes('gainage') || nomExLower.includes('isométrie') || nomExLower.includes('isometrique') || nomExLower.includes('chaise') || nomExLower.includes('l-sit')) {
                if (ex.type !== 'secs' && ex.type !== 'kegel') {
                    ex.type = 'secs';
                }
            }

            // Mise à jour de la barre de progression
            document.getElementById('workout-progress').textContent = `${currentWorkout.currentExIndex + 1} / ${currentWorkout.exercices.length}`;

            // Séance guidée (js/guide.js) : l'application mène la séance elle-même
            if (typeof guideTakeOver === 'function' && guideTakeOver()) return;

            // Si on se repose
            if (currentWorkout.isResting) {
                document.getElementById('workout-ex-view').style.display = 'none';
                document.getElementById('workout-rest-view').style.display = 'flex';
                document.getElementById('workout-end-view').style.display = 'none';

                document.getElementById('btn-next-step').style.display = 'none';
                document.getElementById('workout-controls-secondary').style.display = 'none';
                document.getElementById('btn-skip-rest').style.display = 'flex';

                // Info sur le prochain exercice
                const nextExName = (currentWorkout.currentSet >= ex.series && currentWorkout.currentExIndex + 1 < currentWorkout.exercices.length)
                    ? currentWorkout.exercices[currentWorkout.currentExIndex + 1].nom
                    : `${ex.nom} (Série ${currentWorkout.currentSet + 1}/${ex.series})`;

                document.getElementById('workout-next-ex').textContent = nextExName;

                startRestTimer(ex.repos);
            } else {
                // Si on s'entraîne
                document.getElementById('workout-ex-view').style.display = 'flex';
                document.getElementById('workout-rest-view').style.display = 'none';
                document.getElementById('workout-end-view').style.display = 'none';

                document.getElementById('btn-next-step').style.display = 'flex';
                document.getElementById('workout-controls-secondary').style.display = 'flex';
                document.getElementById('btn-skip-rest').style.display = 'none';
                checkAndShowSmartSurcharge(ex);

                document.getElementById('btn-next-step').textContent = 'Valider la série';

                // Remplir les infos de l'exercice
                document.getElementById('workout-ex-title').textContent = ex.nom;

                // Formater l'objectif selon le type
                const strategy = WorkoutStrategies[ex.type] || WorkoutStrategies['reps'];
                let targetText = strategy.getTargetText(ex);
                // Fallback for custom logic (e.g. reps with weight)
                if ((ex.type === 'reps' || !ex.type) && ex.poids && ex.poids > 0) {
                    targetText = targetText.replace(" reps", ` reps @ ${ex.poids}kg`);
                }
                document.getElementById('workout-ex-target').textContent = targetText;

                let eqTagHtml = ex.equipement ? `<span class="tag" style="font-size: 1.1rem; padding: 8px 16px; background: var(--wash); color: var(--text-primary);">${escapeHtml(ex.equipement)}</span>` : '';
                document.getElementById('workout-ex-meta').innerHTML = `
                    <span class="tag" id="workout-ex-target" style="font-size: 1.1rem; padding: 8px 16px; background: var(--accent-dark); color: var(--accent-color);">${targetText}</span>
                    ${eqTagHtml}
                    <button class="btn-timer" onclick="openEditCurrentEx()" style="margin: 0; padding: 8px 16px; font-size: 0.9rem;">Modifier</button>
                `;

                coachRenderLastPerf(ex);
                coachSaveActive();

                document.getElementById('workout-ex-desc').textContent = ex.description;

                const imgContainer = document.getElementById('workout-ex-img-container');
                if (imgContainer) {
                    imgContainer.innerHTML = hasOwnImage(ex)
                        ? `<img src="${escapeHtml(ex.image)}" alt="${escapeHtml(ex.nom)}" style="max-width: 100%; max-height: 200px; object-fit: contain; border-radius: 12px;" loading="lazy">`
                        : '';
                }

                // Gestion des compteurs manuels
                const interactiveRepsSection = document.getElementById('workout-interactive-reps-section');
                const btnToggleRepsMode = document.getElementById('btn-toggle-reps-mode');
                const btnRepCounter = document.getElementById('btn-rep-counter');
                const btnNextStep = document.getElementById('btn-next-step');

                // Réinitialiser le mode à chaque changement d'étape (ou d'exercice)
                isInteractiveRepsModeActive = false;
                currentInteractiveRepsCount = 0;
                btnToggleRepsMode.innerHTML = 'Compter chaque répétition';
                btnToggleRepsMode.classList.remove('active-timer');
                btnRepCounter.style.display = 'none';
                btnNextStep.style.display = 'flex'; // Toujours s'assurer que le bouton valider la série est visible par défaut

                if (ex.type === 'reps' || ex.type === 'poids' || !ex.type) {
                    interactiveRepsSection.style.display = 'flex';
                    btnToggleRepsMode.style.display = 'inline-flex';
                    document.getElementById('rep-counter-display').textContent = `0 / ${ex.valeur}`;
                } else {
                    interactiveRepsSection.style.display = 'none';
                }

                // Gestion des timers spécifiques (Isométrie ou Kegel)
                const activeTimerSection = document.getElementById('workout-active-timer-section');
                const phaseEl = document.getElementById('workout-active-timer-phase');
                const btnStartTimer = document.getElementById('btn-start-active-timer');
                const btnPauseTimer = document.getElementById('btn-pause-active-timer');

                if (strategy && strategy.setupActiveTimer) {
                    strategy.setupActiveTimer(ex, activeTimerSection, phaseEl, btnStartTimer, btnPauseTimer);
                } else {
                    activeTimerSection.style.display = 'none';
                }

                // Générer les bulles de séries
                const setsContainer = document.getElementById('workout-sets-container');
                setsContainer.innerHTML = '';
                for (let i = 0; i < ex.series; i++) {
                    const bubble = document.createElement('div');
                    const isCompleted = i < currentWorkout.currentSet;

                    bubble.style.width = '40px';
                    bubble.style.height = '40px';
                    bubble.style.borderRadius = '50%';
                    bubble.style.display = 'flex';
                    bubble.style.alignItems = 'center';
                    bubble.style.justifyContent = 'center';
                    bubble.style.fontWeight = 'bold';
                    bubble.style.fontSize = '1.2rem';
                    bubble.style.transition = 'all 0.3s';

                    if (isCompleted) {
                        bubble.style.backgroundColor = 'var(--accent-color)';
                        bubble.style.color = 'var(--on-accent)';
                        bubble.innerHTML = '✓';
                        bubble.style.boxShadow = 'none';
                    } else if (i === currentWorkout.currentSet) {
                        bubble.style.backgroundColor = 'transparent';
                        bubble.style.border = '2px solid var(--accent-color)';
                        bubble.style.color = 'var(--accent-color)';
                        bubble.innerHTML = i + 1;
                    } else {
                        bubble.style.backgroundColor = 'transparent';
                        bubble.style.border = '2px solid var(--border-color)';
                        bubble.style.color = 'var(--text-secondary)';
                        bubble.innerHTML = i + 1;
                    }
                    setsContainer.appendChild(bubble);
                }
            }
        }

        function nextWorkoutStep() {
            triggerHaptic();
            const ex = currentWorkout.exercices[currentWorkout.currentExIndex];

            // On vient de valider une série : on note ce qui a été réalisé
            coachRecordSet(ex);
            currentWorkout.currentSet++;

            // Doit-on se reposer ?
            if (ex.repos > 0) {
                // On se repose sauf si c'est la toute dernière série du tout dernier exercice
                const isLastEx = currentWorkout.currentExIndex === currentWorkout.exercices.length - 1;
                const isLastSet = currentWorkout.currentSet >= ex.series;

                if (!(isLastEx && isLastSet)) {
                    currentWorkout.isResting = true;
                    renderWorkoutStep();
                    return;
                }
            }

            // Si pas de repos, on enchaîne
            advanceAfterRest();
        }

        // Fonction pour démarrer le timer spécifique à l'exercice (isométrie ou kegel)
        function startActiveWorkoutTimer() {
            triggerHaptic();
            const ex = currentWorkout.exercices[currentWorkout.currentExIndex];
            const btn = document.getElementById('btn-start-active-timer');
            const btnPause = document.getElementById('btn-pause-active-timer');
            const timerEl = document.getElementById('workout-active-timer');
            const circleEl = document.getElementById('active-timer-circle');
            const phaseEl = document.getElementById('workout-active-timer-phase');

            btn.style.display = 'none'; // Cacher le bouton Démarrer
            btnPause.style.display = 'flex'; // Afficher le bouton Pause
            isWorkoutTimerPaused = false;

            const circumference = 691;
            circleEl.style.transition = 'none';
            circleEl.style.strokeDashoffset = '0';
            void circleEl.offsetWidth;

            if (activeWorkoutTimerInterval) clearInterval(activeWorkoutTimerInterval);

            const strategy = WorkoutStrategies[ex.type];
            if (strategy && strategy.startTimer) {
                strategy.startTimer(ex, timerEl, phaseEl, circleEl, btnPause, circumference, () => {
                    showSuccess("Temps écoulé ! Validez la série.");
                    document.getElementById('btn-next-step').style.display = 'flex';
                });
            }
        }

        function toggleRepsMode() {
            triggerHaptic();
            isInteractiveRepsModeActive = !isInteractiveRepsModeActive;
            const btnToggle = document.getElementById('btn-toggle-reps-mode');
            const btnRepCounter = document.getElementById('btn-rep-counter');
            const btnNextStep = document.getElementById('btn-next-step');
            const ex = currentWorkout.exercices[currentWorkout.currentExIndex];

            if (isInteractiveRepsModeActive) {
                btnToggle.innerHTML = 'Arrêter de compter';
                btnToggle.classList.add('active-timer');

                // Show counter button, hide regular next button
                btnRepCounter.style.display = 'flex';
                btnNextStep.style.display = 'none';

                currentInteractiveRepsCount = 0;
                document.getElementById('rep-counter-display').textContent = `0 / ${ex.valeur}`;
            } else {
                btnToggle.innerHTML = 'Compter chaque répétition';
                btnToggle.classList.remove('active-timer');

                // Hide counter button, show regular next button
                btnRepCounter.style.display = 'none';
                btnNextStep.style.display = 'flex';
            }
        }

        function countRep() {
            triggerHaptic();
            if (!isInteractiveRepsModeActive) return;

            const ex = currentWorkout.exercices[currentWorkout.currentExIndex];
            currentInteractiveRepsCount++;

            // Play a pleasant beep for each rep
            playBeep(500 + (currentInteractiveRepsCount * 20), 0.1, 'triangle');

            document.getElementById('rep-counter-display').textContent = `${currentInteractiveRepsCount} / ${ex.valeur}`;

            // Add a little pop animation class dynamically
            const btn = document.getElementById('btn-rep-counter');
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => { btn.style.transform = ''; }, 100);

            if (currentInteractiveRepsCount >= ex.valeur) {
                // Goal reached! Play success sound and proceed
                setTimeout(() => {
                    playBeep(800, 0.4);
                    // Automatically trigger the next step
                    document.getElementById('btn-next-step').style.display = 'flex'; // show briefly
                    document.getElementById('btn-next-step').click();
                }, 300);
            }
        }

        function togglePauseActiveTimer() {
            triggerHaptic();
            isWorkoutTimerPaused = !isWorkoutTimerPaused;
            const btnPause = document.getElementById('btn-pause-active-timer');
            const phaseEl = document.getElementById('workout-active-timer-phase');
            const circleEl = document.getElementById('active-timer-circle');

            if (isWorkoutTimerPaused) {
                btnPause.innerHTML = 'Reprendre';
                btnPause.classList.add('active-timer');
                phaseEl.dataset.originalText = phaseEl.textContent;
                phaseEl.textContent = "En pause";
                circleEl.style.transition = 'none'; // Stop circle animation
            } else {
                btnPause.innerHTML = 'Pause';
                btnPause.classList.remove('active-timer');
                if (phaseEl.dataset.originalText) {
                    phaseEl.textContent = phaseEl.dataset.originalText;
                }
                circleEl.style.transition = 'stroke-dashoffset 1s linear';
            }
        }

        function advanceAfterRest() {
            currentWorkout.isResting = false;
            if (currentWorkout.restInterval) clearInterval(currentWorkout.restInterval);

            const ex = currentWorkout.exercices[currentWorkout.currentExIndex];

            if (currentWorkout.currentSet >= ex.series) {
                // Exercice terminé, on passe au suivant
                currentWorkout.currentExIndex++;
                currentWorkout.currentSet = 0;

                if (currentWorkout.currentExIndex >= currentWorkout.exercices.length) {
                    // SÉANCE TERMINÉE
                    showWorkoutEnd();
                    return;
                }
            }
            renderWorkoutStep();
        }

        function startRestTimer(duration) {
            let timeRemaining = duration;
            const timerEl = document.getElementById('workout-rest-timer');
            const circleEl = document.getElementById('rest-timer-circle');
            const btnPause = document.getElementById('btn-pause-rest-timer');
            const circumference = 691; // 2 * pi * 110 (rayon)

            isRestTimerPaused = false;
            if (btnPause) {
                btnPause.innerHTML = 'Pause';
                btnPause.classList.remove('active-timer');
            }

            timerEl.textContent = timeRemaining;
            circleEl.style.transition = 'none'; // Désactiver la transition pour reset instantané
            circleEl.style.strokeDashoffset = '0'; // Remettre à zéro

            if (currentWorkout.restInterval) clearInterval(currentWorkout.restInterval);

            // Forcer un reflow pour que la transition css s'applique correctement ensuite
            void circleEl.offsetWidth;
            circleEl.style.transition = 'stroke-dashoffset 1s linear';

            // Beep au début du repos (optionnel)
            playBeep(400, 0.1);
            triggerHaptic();

            currentWorkout.restInterval = setInterval(() => {
                if (isRestTimerPaused) {
                    circleEl.style.transition = 'none';
                    return;
                } else {
                    circleEl.style.transition = 'stroke-dashoffset 1s linear';
                }

                timeRemaining--;
                timerEl.textContent = timeRemaining;

                // Mise à jour de la barre circulaire
                const progress = ((duration - timeRemaining) / duration);
                const offset = circumference * progress;
                circleEl.style.strokeDashoffset = offset;

                // Beeps pour les 3 dernières secondes
                if (timeRemaining > 0 && timeRemaining <= 3) {
                    playBeep(600, 0.1);
                }

                if (timeRemaining <= 0) {
                    clearInterval(currentWorkout.restInterval);
                    // Long Beep final
                    playBeep(800, 0.5);
                    advanceAfterRest();
                }
            }, 1000);
        }

        function togglePauseRestTimer() {
            triggerHaptic();
            isRestTimerPaused = !isRestTimerPaused;
            const btnPause = document.getElementById('btn-pause-rest-timer');
            const circleEl = document.getElementById('rest-timer-circle');

            if (isRestTimerPaused) {
                btnPause.innerHTML = 'Reprendre';
                btnPause.classList.add('active-timer');
                circleEl.style.transition = 'none';
            } else {
                btnPause.innerHTML = 'Pause';
                btnPause.classList.remove('active-timer');
                circleEl.style.transition = 'stroke-dashoffset 1s linear';
            }
        }

        function skipRest() {
            triggerHaptic();
            advanceAfterRest();
        }

        function skipCurrentExercice() {
            triggerHaptic();
            if (confirm("Voulez-vous vraiment passer cet exercice pour cette séance ?")) {
                // Clear any timers
                if (currentWorkout.restInterval) clearInterval(currentWorkout.restInterval);
                if (activeWorkoutTimerInterval) {
                    clearInterval(activeWorkoutTimerInterval);
                    activeWorkoutTimerInterval = null;
                }

                currentWorkout.currentExIndex++;
                currentWorkout.currentSet = 0;
                currentWorkout.isResting = false;

                if (currentWorkout.currentExIndex >= currentWorkout.exercices.length) {
                    showWorkoutEnd();
                } else {
                    renderWorkoutStep();
                }
            }
        }

        function delayCurrentExercice() {
            triggerHaptic();
            if (currentWorkout.currentExIndex >= currentWorkout.exercices.length - 1) {
                alert("C'est déjà le dernier exercice de la liste.");
                return;
            }

            if (confirm("Déplacer cet exercice à la fin de la séance ?")) {
                // Clear any timers
                if (currentWorkout.restInterval) clearInterval(currentWorkout.restInterval);
                if (activeWorkoutTimerInterval) {
                    clearInterval(activeWorkoutTimerInterval);
                    activeWorkoutTimerInterval = null;
                }

                const currentEx = currentWorkout.exercices.splice(currentWorkout.currentExIndex, 1)[0];
                currentWorkout.exercices.push(currentEx);

                // Index reste le même, mais ça pointe vers le nouvel exercice qui a pris la place
                currentWorkout.currentSet = 0;
                currentWorkout.isResting = false;

                renderWorkoutStep();
                showSuccess("Exercice déplacé à la fin de la séance.");
            }
        }

        function openWorkoutQueue() {
            triggerHaptic();
            renderWorkoutQueue();
            document.getElementById('modal-workout-queue').classList.add('active');
        }

        function closeWorkoutQueue(event) {
            if (event && event.target !== document.getElementById('modal-workout-queue') && event.target.className !== 'close-btn') {
                return;
            }
            triggerHaptic();
            document.getElementById('modal-workout-queue').classList.remove('active');

            // Séance guidée : on garde la progression, l'utilisateur reprend quand il veut
            if (typeof guide !== 'undefined' && guide.active) {
                guideRender();
                return;
            }

            // Re-render the workout step in case the immediate next exercise changed
            if (document.getElementById('workout-screen').style.display !== 'none' && !currentWorkout.isResting) {
                renderWorkoutStep();
            } else if (currentWorkout.isResting) {
                 // Update the "up next" text
                 const ex = currentWorkout.exercices[currentWorkout.currentExIndex];
                 const nextExName = (currentWorkout.currentSet >= ex.series && currentWorkout.currentExIndex + 1 < currentWorkout.exercices.length)
                    ? currentWorkout.exercices[currentWorkout.currentExIndex + 1].nom
                    : `${ex.nom} (Série ${currentWorkout.currentSet + 1}/${ex.series})`;
                 document.getElementById('workout-next-ex').textContent = nextExName;
            }
        }

        function moveWorkoutQueueItem(index, direction) {
            triggerHaptic();
            if (direction === -1 && index > currentWorkout.currentExIndex + 1) {
                // Move up
                const temp = currentWorkout.exercices[index];
                currentWorkout.exercices[index] = currentWorkout.exercices[index - 1];
                currentWorkout.exercices[index - 1] = temp;
                renderWorkoutQueue();
            } else if (direction === 1 && index < currentWorkout.exercices.length - 1 && index > currentWorkout.currentExIndex) {
                // Move down
                const temp = currentWorkout.exercices[index];
                currentWorkout.exercices[index] = currentWorkout.exercices[index + 1];
                currentWorkout.exercices[index + 1] = temp;
                renderWorkoutQueue();
            }
        }

        function renderWorkoutQueue() {
            const list = document.getElementById('modal-workout-queue-list');
            list.innerHTML = '';

            currentWorkout.exercices.forEach((ex, index) => {
                const li = document.createElement('li');
                li.className = 'ex-item';
                li.style.display = 'flex';
                li.style.gap = '15px';
                li.style.position = 'relative';
                li.style.alignItems = 'center';

                if (index < currentWorkout.currentExIndex) {
                    // Already done
                    li.style.opacity = '0.4';
                    li.innerHTML = `
                        <div style="font-weight: bold; width: 30px; text-align: center;">✓</div>
                        <div style="flex-grow: 1;">
                            <h4 style="text-decoration: line-through;">${index + 1}. ${ex.nom}</h4>
                        </div>
                    `;
                } else if (index === currentWorkout.currentExIndex) {
                    // Current
                    li.style.border = '2px solid var(--accent-color)';
                    li.style.padding = '10px';
                    li.style.borderRadius = '12px';
                    li.innerHTML = `
                        <div style="font-weight: bold; width: 30px; text-align: center; color: var(--accent-color);">▶</div>
                        <div style="flex-grow: 1;">
                            <h4 style="color: var(--accent-color);">${index + 1}. ${ex.nom} (En cours)</h4>
                            <div style="font-size: 0.8rem; color: var(--text-secondary);">${ex.series} x ${ex.valeur} ${ex.type}</div>
                        </div>
                    `;
                } else {
                    // Upcoming
                    const imgUrl = getExImage(ex);

                    let upBtn = index > currentWorkout.currentExIndex + 1 ? `<button onclick="moveWorkoutQueueItem(${index}, -1)" style="background: var(--wash); color: var(--ink); border: none; border-radius: 8px; width: 36px; height: 36px; font-weight: bold; cursor: pointer;">↑</button>` : `<div style="width: 36px; height: 36px;"></div>`;
                    let downBtn = index < currentWorkout.exercices.length - 1 ? `<button onclick="moveWorkoutQueueItem(${index}, 1)" style="background: var(--wash); color: var(--ink); border: none; border-radius: 8px; width: 36px; height: 36px; font-weight: bold; cursor: pointer;">↓</button>` : `<div style="width: 36px; height: 36px;"></div>`;

                    li.innerHTML = `
                        <div style="display: flex; flex-direction: column; gap: 5px;">
                            ${upBtn}
                            ${downBtn}
                        </div>
                        <img src="${imgUrl}" alt="${ex.nom}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px; flex-shrink: 0;" loading="lazy">
                        <div style="flex-grow: 1;">
                            <h4>${index + 1}. ${ex.nom}</h4>
                            <div style="font-size: 0.8rem; color: var(--text-secondary);">${ex.series} x ${ex.valeur} ${ex.type} · repos ${ex.repos} s</div>
                        </div>
                    `;
                }
                list.appendChild(li);
            });
        }

        function showWorkoutEnd() {
            if (typeof guideStop === 'function') guideStop();
            document.getElementById('workout-progress').textContent = "Terminé";
            document.getElementById('workout-ex-view').style.display = 'none';
            document.getElementById('workout-rest-view').style.display = 'none';
            document.getElementById('workout-end-view').style.display = 'flex';
            // Pas de confettis : la fin d'une séance de rééducation se salue sobrement.

            document.getElementById('workout-controls').style.display = 'none';

            // Mettre à jour l'historique de complétion avec les dates
            let history = {};
            try {
                history = JSON.parse(localStorage.getItem('fitness_history') || '{}');
            } catch (e) {
                console.error("Erreur lors de la lecture de l'historique:", e);
            }

            // Legacy counter
            history[currentWorkout.planId] = (history[currentWorkout.planId] || 0) + 1;
            localStorage.setItem('fitness_history', JSON.stringify(history));

            // Journal détaillé : séries réalisées, durée, volume
            const session = coachCommitSession(true);
            coachRenderWorkoutSummary(session);

            document.getElementById('feedback-saved').style.display = 'none';

            // Rafraîchir l'interface (pour le badge)
            renderPlans(db.plans);
            coachCheckResumable();
            updateStorageInfo();
        }

        // --- Stats Rendering ---
        function renderStats() {
            const heatmapContainer = document.getElementById('stats-heatmap');
            const historyListContainer = document.getElementById('stats-history-list');
            const weeklyChartContainer = document.getElementById('stats-weekly-chart');

            heatmapContainer.innerHTML = '';
            historyListContainer.innerHTML = '';
            weeklyChartContainer.innerHTML = '';

            coachRenderStatsExtras();

            let sessions = [];
            try {
                sessions = JSON.parse(localStorage.getItem('fitness_sessions') || '[]');
            } catch (e) {}

            // Heatmap logic (last 30 days)
            const today = new Date();
            today.setHours(0,0,0,0);

            // Create a map of date strings (YYYY-MM-DD) to count
            const sessionCounts = {};
            sessions.forEach(s => {
                const dateStr = new Date(s.date).toISOString().split('T')[0];
                sessionCounts[dateStr] = (sessionCounts[dateStr] || 0) + 1;
            });

            // Weekly Chart Logic (Last 7 days)
            const daysOfWeek = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
            const maxDailySessions = Math.max(...Object.values(sessionCounts), 1); // Avoid div by zero

            for (let i = 6; i >= 0; i--) {
                const d = new Date(today);
                d.setDate(d.getDate() - i);
                const dateStr = d.toISOString().split('T')[0];
                const count = sessionCounts[dateStr] || 0;

                const dayName = daysOfWeek[d.getDay()];

                // Height ratio (max height = 100px)
                const height = count > 0 ? Math.max((count / maxDailySessions) * 100, 15) : 5;

                const col = document.createElement('div');
                col.style.display = 'flex';
                col.style.flexDirection = 'column';
                col.style.alignItems = 'center';
                col.style.gap = '8px';
                col.style.width = '30px';

                const bar = document.createElement('div');
                bar.style.width = '16px';
                bar.style.height = '0px'; // Start at 0 for animation
                bar.style.borderRadius = '8px';
                bar.style.transition = 'height 1s cubic-bezier(0.2, 0.8, 0.2, 1)';

                if (count === 0) {
                    bar.style.backgroundColor = 'var(--wash)';
                } else {
                    bar.style.background = 'var(--accent-gradient)';
                }

                // Trigger animation after append
                setTimeout(() => {
                    bar.style.height = `${height}px`;
                }, 50 * (6 - i)); // Staggered animation

                const label = document.createElement('div');
                label.textContent = dayName;
                label.style.fontSize = '0.75rem';
                label.style.color = count > 0 ? 'var(--ink)' : 'var(--text-secondary)';
                label.style.fontWeight = count > 0 ? 'bold' : 'normal';

                col.appendChild(bar);
                col.appendChild(label);
                weeklyChartContainer.appendChild(col);
            }

            // Muscle Heatmap generation
            // Analyser les muscles ciblés lors des 7 derniers jours
            const sevenDaysAgo = new Date(today);
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

            const muscleCounts = {};
            const recentMuscleSessions = sessions.filter(s => new Date(s.date) >= sevenDaysAgo);

            recentMuscleSessions.forEach(s => {
                const plan = db.plans.find(p => p.id === s.planId);
                if (plan && plan.exercices_ids) {
                    plan.exercices_ids.forEach(exId => {
                        const ex = db.exercices.find(e => String(e.id) === String(exId));
                        if (ex && ex.tags) {
                            const exTags = ex.tags.split(',').map(t => t.trim().toLowerCase());
                            exTags.forEach(tag => {
                                // Exclure les tags non-musculaires courants si on veut être précis,
                                // mais pour faire simple, on prend tous les tags d'équipement/muscle.
                                // Idéalement, il faudrait un champ "muscles" dans la base.
                                if(tag !== 'poids du corps' && tag !== 'haltères' && tag !== 'barre') {
                                    muscleCounts[tag] = (muscleCounts[tag] || 0) + 1;
                                }
                            });
                        }
                    });
                }
            });

            if (Object.keys(muscleCounts).length === 0) {
                heatmapContainer.innerHTML = '<div style="color: var(--text-secondary); text-align: center; width: 100%;">Rien cette semaine pour le moment.</div>';
            } else {
                const maxMuscleCount = Math.max(...Object.values(muscleCounts), 1);

                Object.entries(muscleCounts).sort((a, b) => b[1] - a[1]).forEach(([muscle, count]) => {
                    const box = document.createElement('div');
                    box.className = 'tag';
                    // Calcul d'une opacité basée sur la fréquence
                    const intensity = Math.max(0.2, count / maxMuscleCount);
                    box.style.background = `color-mix(in srgb, var(--accent) ${Math.round(intensity * 35)}%, transparent)`; // l'encre, plus ou moins appuyée
                    box.style.color = 'var(--ink)';
                    box.style.border = '1px solid var(--rule)';
                    box.style.margin = '2px';
                    box.title = `${muscle}: ${count} exercice(s) dans les 7 derniers jours`;
                    box.textContent = muscle.charAt(0).toUpperCase() + muscle.slice(1);
                    heatmapContainer.appendChild(box);
                });
            }

            // History list logic (last 10 sessions)
            const recentSessions = [...sessions].reverse().slice(0, 10);

            if (recentSessions.length === 0) {
                historyListContainer.innerHTML = '<div style="color: var(--text-secondary); text-align: center; padding: 2rem;">Aucune séance enregistrée pour le moment.</div>';
                return;
            }

            recentSessions.forEach(s => {
                const date = new Date(s.date);
                const formatter = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

                const item = document.createElement('div');
                item.style.backgroundColor = 'var(--inset)';
                item.style.border = '1px solid var(--border-color)';
                item.style.padding = '15px';
                item.style.borderRadius = '16px';
                item.style.display = 'flex';
                item.style.justifyContent = 'space-between';
                item.style.alignItems = 'center';

                const details = coachFormatSessionDetails(s);
                const note = s.note
                    ? `<div style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 6px; font-style: italic;">« ${escapeHtml(s.note)} »</div>`
                    : '';
                const badge = s.termine === false
                    ? '<div style="background: var(--signal-wash); color: var(--signal); padding: 5px 10px; border-radius: 20px; font-size: 0.8rem; font-weight: bold; white-space: nowrap;">Partielle</div>'
                    : '<div style="background: var(--accent-dark); color: var(--accent-color); padding: 5px 10px; border-radius: 20px; font-size: 0.8rem; font-weight: bold; white-space: nowrap;">✓ Terminé</div>';

                item.style.alignItems = 'flex-start';
                item.innerHTML = `
                    <div style="flex: 1; min-width: 0;">
                        <div style="color: var(--ink); font-weight: 600;">${escapeHtml(s.nom)}</div>
                        <div style="color: var(--text-secondary); font-size: 0.85rem; text-transform: capitalize;">${formatter.format(date)}</div>
                        ${details ? `<div style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 4px;">${escapeHtml(details)}</div>` : ''}
                        ${note}
                    </div>
                    ${badge}
                `;
                historyListContainer.appendChild(item);
            });
        }

        function finishWorkout() {
            triggerHaptic();
            quitWorkout();
        }

        function quitWorkout() {
            triggerHaptic();
            if (typeof guideStop === 'function') {
                guideStop();
                guide.sessionOff = false;
            }
            coachOnWorkoutQuit();

            if (currentWorkout.restInterval) clearInterval(currentWorkout.restInterval);
            if (activeWorkoutTimerInterval) {
                clearInterval(activeWorkoutTimerInterval);
                activeWorkoutTimerInterval = null;
            }
            document.getElementById('workout-screen').style.display = 'none';
            document.getElementById('workout-controls').style.display = 'block'; // Reset for next time
            document.body.style.overflow = 'auto';
            if (currentTab === 'today' && typeof renderToday === 'function') renderToday();
        }

        // --- Régler un exercice avant ou pendant la séance ---
        function openEditCurrentEx() {
            openEditExModal(currentWorkout.exercices[currentWorkout.currentExIndex], 'workout');
        }

        /**
         * Ouvre la fenêtre de réglage. `mode` : 'temp' (avant la séance, depuis la
         * fiche d'un programme) ou 'workout' (pendant la séance). Les réglages valent
         * pour cette séance ; « Garder ces réglages » les reporte dans la fiche.
         */
        function openEditExModal(ex, mode, index) {
            if (!ex) return;
            triggerHaptic();
            const modal = document.getElementById('modal-edit-ex');
            modal.dataset.mode = mode;
            if (mode === 'temp') modal.dataset.editingTempIndex = index;

            document.getElementById('edit-ex-title').textContent = ex.nom || "Régler l'exercice";
            document.getElementById('edit-ex-sub').textContent = mode === 'temp'
                ? 'Réglages pour cette séance.'
                : 'Réglages pour la suite de la séance.';

            const types = ['reps', 'secs', 'kegel', 'poids', 'distance'];
            document.getElementById('edit-ex-type').value = types.includes(ex.type) ? ex.type : 'reps';
            document.getElementById('edit-ex-series').value = ex.series || 1;
            document.getElementById('edit-ex-valeur').value = ex.valeur;
            document.getElementById('edit-ex-poids').value = ex.poids || 0;
            document.getElementById('edit-ex-kegel-on').value = ex.kegel_on || 5;
            document.getElementById('edit-ex-kegel-off').value = ex.kegel_off || 5;
            document.getElementById('edit-ex-repos').value = ex.repos || 0;
            document.getElementById('edit-ex-tempo').value = guideTempo(ex);
            document.getElementById('edit-ex-unilateral').checked = !!ex.unilateral;

            const source = db.exercices.find(e => String(e.id) === String(ex.id));
            document.getElementById('edit-ex-persist-row').style.display = source ? '' : 'none';
            document.getElementById('edit-ex-persist').checked = false;

            etapesEditorMount('edit-ex-etapes', ex.etapes, () => { updateEditExUI(); });
            updateEditExUI();
            modal.classList.add('active');
        }

        /** Lit la fenêtre de réglage : un exercice « brouillon ». */
        function readEditExForm() {
            const num = (id, def) => {
                const v = parseFloat(document.getElementById(id).value);
                return Number.isFinite(v) ? v : def;
            };
            const type = document.getElementById('edit-ex-type').value;
            return {
                type,
                series: Math.max(1, Math.round(num('edit-ex-series', 1))),
                valeur: Math.max(type === 'distance' ? 0.1 : 1, num('edit-ex-valeur', 1)),
                repos: Math.max(0, Math.round(num('edit-ex-repos', 0))),
                poids: Math.max(0, num('edit-ex-poids', 0)),
                kegel_on: Math.max(1, Math.round(num('edit-ex-kegel-on', 5))),
                kegel_off: Math.max(1, Math.round(num('edit-ex-kegel-off', 5))),
                tempo: Math.min(10, Math.max(1.5, num('edit-ex-tempo', 3))),
                unilateral: document.getElementById('edit-ex-unilateral').checked,
                etapes: GUIDE_ETAPE_TYPES.includes(type) ? etapesEditorRead('edit-ex-etapes') : []
            };
        }

        function updateEditExUI() {
            const type = document.getElementById('edit-ex-type').value;
            const aEtapes = GUIDE_ETAPE_TYPES.includes(type) && etapesEditorRead('edit-ex-etapes').length > 0;
            const libelles = {
                reps: 'Répétitions', poids: 'Répétitions', secs: 'Maintien (s)',
                kegel: aEtapes ? 'Répétitions' : 'Cycles', distance: 'Distance (km)'
            };
            document.getElementById('lbl-edit-ex-valeur').textContent = libelles[type] || 'Répétitions';
            document.getElementById('edit-poids-container').style.display = type === 'poids' ? '' : 'none';
            // Avec un déroulé, les étapes remplacent contraction / relâchement
            document.getElementById('edit-kegel-container').style.display = (type === 'kegel' && !aEtapes) ? 'flex' : 'none';
            document.getElementById('edit-etapes-block').style.display = GUIDE_ETAPE_TYPES.includes(type) ? '' : 'none';
            document.getElementById('edit-tempo-row').style.display = (type !== 'kegel' && !aEtapes) ? '' : 'none';
            document.getElementById('edit-unilateral-row').style.display = type === 'kegel' ? 'none' : '';
            updateEditExSummary();
        }

        /** « 3 séries · environ 5 min 40 » : la durée que prendra l'exercice. */
        function updateEditExSummary() {
            const box = document.getElementById('edit-ex-summary');
            if (!box) return;
            const draft = readEditExForm();
            if (draft.type === 'distance') {
                box.textContent = '';
                return;
            }
            const serie = setDuration(draft);
            const total = draft.series * serie + (draft.series - 1) * draft.repos;
            const morceaux = [`${draft.series} série${draft.series > 1 ? 's' : ''} de ${formatShortDuration(serie)}`];
            if (draft.series > 1 && draft.repos > 0) morceaux.push(`repos ${formatShortDuration(draft.repos)}`);
            box.textContent = `${morceaux.join(' · ')} — environ ${formatShortDuration(total)} en tout`;
        }

        function closeEditExModal(event) {
            if (event && event.target !== document.getElementById('modal-edit-ex') && event.target.className !== 'close-btn') {
                return;
            }
            triggerHaptic();
            document.getElementById('modal-edit-ex').classList.remove('active');
        }

        /** Reporte un réglage sur un exercice (clone de séance ou fiche). */
        function applyExSettings(ex, r) {
            ex.series = r.series;
            ex.type = r.type;
            ex.valeur = r.valeur;
            ex.repos = r.repos;
            ex.poids = r.poids;
            ex.unilateral = r.unilateral;
            ex.tempo = r.tempo;
            if (r.type === 'kegel') {
                ex.kegel_on = r.kegel_on;
                ex.kegel_off = r.kegel_off;
            }
            if (GUIDE_ETAPE_TYPES.includes(r.type)) {
                if (r.etapes.length) ex.etapes = r.etapes.map(e => Object.assign({}, e));
                else delete ex.etapes;
            }
        }

        function saveEditEx() {
            triggerHaptic();
            const reglage = readEditExForm();
            const modal = document.getElementById('modal-edit-ex');
            const mode = modal.dataset.mode;
            const ex = mode === 'temp'
                ? currentViewedPlanExercises[parseInt(modal.dataset.editingTempIndex, 10)]
                : currentWorkout.exercices[currentWorkout.currentExIndex];
            if (!ex) return;
            applyExSettings(ex, reglage);

            if (document.getElementById('edit-ex-persist').checked) {
                const source = db.exercices.find(e => String(e.id) === String(ex.id));
                if (source) {
                    applyExSettings(source, reglage);
                    coachSaveDb();
                }
            }

            closeEditExModal();
            if (mode === 'temp') {
                renderPlanExercisesList();
            } else {
                coachSaveActive();
                renderWorkoutStep(); // la série en cours repart avec le nouveau réglage
            }
        }

        // Utilitaire: Émettre un bip
        let sharedAudioCtx = null;
        function playBeep(frequency, duration, type = 'sine') {
            if (!soundEnabled) return;

            try {
                const AudioContext = window.AudioContext || window.webkitAudioContext;
                if (!AudioContext) return;
                if (!sharedAudioCtx) {
                    sharedAudioCtx = new AudioContext();
                }

                // Si le contexte est suspendu (sécurité navigateur), on le réveille
                if (sharedAudioCtx.state === 'suspended') {
                    sharedAudioCtx.resume();
                }

                const osc = sharedAudioCtx.createOscillator();
                const gainNode = sharedAudioCtx.createGain();

                osc.type = type;
                osc.frequency.setValueAtTime(frequency, sharedAudioCtx.currentTime);

                // Enveloppe sonore (fade out) pour éviter le clic sec
                gainNode.gain.setValueAtTime(1, sharedAudioCtx.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.001, sharedAudioCtx.currentTime + duration);

                osc.connect(gainNode);
                gainNode.connect(sharedAudioCtx.destination);

                osc.start();
                osc.stop(sharedAudioCtx.currentTime + duration);
            } catch (e) { console.warn("L'audio n'est pas encore supporté ou autorisé", e); }
        }

        function closeExModal(event) {
            if (event && event.target !== document.getElementById('modal-ex') && event.target.className !== 'close-btn') {
                return;
            }
            triggerHaptic();
            document.getElementById('modal-ex').classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        function addPlanToCalendar() {
            triggerHaptic();
            if (!currentViewedPlan) return;

            // Calculate start and end times (e.g., today at 18:00 for 1 hour)
            const now = new Date();
            let start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 18, 0, 0); // Default to 18:00 today
            if (now.getHours() >= 18) {
                 // If it's already past 18:00, schedule for tomorrow
                 start.setDate(start.getDate() + 1);
            }
            const end = new Date(start.getTime() + 60 * 60 * 1000); // 1 hour duration

            const formatICSDate = (date) => {
                return date.toISOString().replace(/-|:|\.\d+/g, '');
            };

            const uid = Date.now().toString() + "@fittrackpro.local";
            const summary = `Entraînement : ${currentViewedPlan.nom}`;
            const description = `Programme : ${currentViewedPlan.nom}\\n${currentViewedPlan.description}\\n\\nPréparez-vous à transpirer avec FitTrack Pro !`;

            const icsContent = [
                "BEGIN:VCALENDAR",
                "VERSION:2.0",
                "PRODID:-//FitTrack Pro//FR",
                "BEGIN:VEVENT",
                `UID:${uid}`,
                `DTSTAMP:${formatICSDate(new Date())}`,
                `DTSTART:${formatICSDate(start)}`,
                `DTEND:${formatICSDate(end)}`,
                `SUMMARY:${summary}`,
                `DESCRIPTION:${description}`,
                "BEGIN:VALARM",
                "TRIGGER:-PT30M", // Reminder 30 mins before
                "ACTION:DISPLAY",
                "DESCRIPTION:Rappel d'entraînement",
                "END:VALARM",
                "END:VEVENT",
                "END:VCALENDAR"
            ].join("\n");

            // Create a blob and trigger download
            const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Workout_${currentViewedPlan.nom.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.ics`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);

            showSuccess("Événement calendrier généré !");
        }

        function closeModal(event) {
            if (event && event.target !== document.getElementById('modal') && event.target.className !== 'close-btn') {
                return;
            }
            triggerHaptic();
            currentViewedPlan = null;
            currentViewedPlanExercises = [];
            document.getElementById('modal').classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // --- Add Exercice to Plan Modal ---
        function openAddExModal() {
            triggerHaptic();
            document.getElementById('search-modal-add').value = '';
            renderTagsFilter('modal-add-tags-container', db.exercices, 'modalAdd');
            handleModalSearch();
            document.getElementById('modal-add-ex').classList.add('active');
        }

        function closeAddExModal(event) {
            if (event && event.target !== document.getElementById('modal-add-ex') && event.target.className !== 'close-btn') {
                return;
            }
            triggerHaptic();
            document.getElementById('modal-add-ex').classList.remove('active');
        }

        function handleModalSearch() {
            const query = document.getElementById('search-modal-add').value.toLowerCase();
            const activeTag = activeTagFilters['modalAdd'];

            const filtered = db.exercices.filter(e => {
                const matchesQuery = (e.nom && e.nom.toLowerCase().includes(query)) ||
                                     (e.description && e.description.toLowerCase().includes(query)) ||
                                     (e.tags && e.tags.toLowerCase().includes(query));
                const matchesTag = activeTag ? (e.tagsArray && e.tagsArray.includes(activeTag)) : true;
                return matchesQuery && matchesTag;
            });

            renderModalAddExercices(filtered);
        }

        function addExerciceToTempPlan(ex) {
            triggerHaptic();
            // Clone the exercice and push it to the temp list
            currentViewedPlanExercises.push(structuredClone(ex));
            renderPlanExercisesList();
            closeAddExModal();
        }

        function renderModalAddExercices(exercicesToRender) {
            const grid = document.getElementById('modal-add-grid');
            grid.innerHTML = '';

            if (exercicesToRender.length === 0) {
                grid.innerHTML = '<div style="color:var(--text-secondary); text-align:center; padding:2rem;">Aucun exercice trouvé.</div>';
                return;
            }

            exercicesToRender.forEach(ex => {
                const imgUrl = getExImage(ex);
                const card = document.createElement('div');
                card.className = 'card quick-ex-card';
                card.style.flexDirection = 'row';
                card.style.alignItems = 'center';
                card.style.padding = '10px';
                card.style.gap = '15px';
                card.style.cursor = 'pointer';
                card.style.marginBottom = '10px'; // Stacked vertically

                card.onclick = () => addExerciceToTempPlan(ex);

                card.innerHTML = `
                    <div style="width: 28px; height: 28px; border-radius: 50%; background: var(--accent-dark); color: var(--accent-color); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.2rem; flex-shrink: 0;">+</div>
                    <img src="${imgUrl}" alt="${ex.nom}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px; flex-shrink: 0;" loading="lazy">
                    <div style="flex-grow: 1; overflow: hidden;">
                        <div class="card-title" style="margin-bottom: 2px; font-size: 1rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${ex.nom}</div>
                        <div style="color: var(--text-secondary); font-size: 0.8rem;">${ex.series}x${ex.valeur} ${ex.type} | ${ex.repos}s</div>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        // Utilities
        function showLoader() { document.getElementById('loader').style.display = 'block'; }
        function hideLoader() { document.getElementById('loader').style.display = 'none'; }
        function showError(msg) {
            const el = document.getElementById('error-container');
            el.textContent = msg;
            el.style.display = 'block';
        }
        function hideError() { document.getElementById('error-container').style.display = 'none'; }
        function showSuccess(msg) {
            const el = document.getElementById('success-container');
            el.textContent = msg;
            el.style.display = 'block';
            setTimeout(hideSuccess, 5000);
        }
        function hideSuccess() { document.getElementById('success-container').style.display = 'none'; }

        // Service Worker Registration for PWA
        if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('sw.js').catch(registrationError => {
                    console.error("L'enregistrement du Service Worker a échoué : ", registrationError);
                });
            });
        }

        // Swipe to dismiss logic for modals
        function initSwipeToDismiss() {
            const modals = document.querySelectorAll('.modal-overlay');

            modals.forEach(overlay => {
                const content = overlay.querySelector('.modal-content');
                if (!content) return;

                let startY = 0;
                let currentY = 0;
                let isDragging = false;

                content.addEventListener('touchstart', (e) => {
                    // Only start drag if we are at the very top of the modal scroll
                    if (content.scrollTop > 0) return;

                    startY = e.touches[0].clientY;
                    isDragging = true;
                    content.classList.add('dragging');
                }, { passive: true });

                content.addEventListener('touchmove', (e) => {
                    if (!isDragging) return;

                    const y = e.touches[0].clientY;
                    const deltaY = y - startY;

                    // Only allow dragging downwards
                    if (deltaY > 0) {
                        currentY = deltaY;
                        content.style.transform = `translateY(${deltaY}px)`;
                        // Prevent scrolling while dragging down
                        e.preventDefault();
                    }
                }, { passive: false });

                content.addEventListener('touchend', () => {
                    if (!isDragging) return;
                    isDragging = false;
                    content.classList.remove('dragging');

                    // Threshold to close (e.g., 100px)
                    if (currentY > 100) {
                        // Close modal based on ID
                        const modalId = overlay.id;
                        if (modalId === 'modal') closeModal();
                        else if (modalId === 'modal-ex') closeExModal();
                        else if (modalId === 'modal-quick-settings') closeQuickWorkoutSettings();
                        else if (modalId === 'modal-add-ex') closeAddExModal();
                        else if (modalId === 'modal-edit-ex') closeEditExModal();
                        else if (modalId === 'modal-workout-queue') closeWorkoutQueue();
                        else {
                            overlay.classList.remove('active');
                            document.body.style.overflow = 'auto';
                        }
                    }

                    // Reset transform to allow CSS transitions to take over
                    content.style.transform = '';
                    currentY = 0;
                });
            });
        }

        // Start
        if (typeof window !== 'undefined') {
            window.onload = () => {
                init();
                initSwipeToDismiss();
            };
        }

        if (typeof module !== 'undefined' && module.exports) {
            module.exports = { extractUniqueTags, showError, showSuccess };
        }

        // Smart Surcharge ("TDAH Friendly")
        function checkAndShowSmartSurcharge(ex) {
            const btnSurcharge = document.getElementById('btn-smart-surcharge');

            // On affiche le bouton seulement si l'exercice a une notion de progression (reps, secs, poids)
            if (['reps', 'secs', 'poids'].includes(ex.type || 'reps')) {
                btnSurcharge.style.display = 'block';

                let surchargeText = "Progresser : ";
                if (ex.type === 'poids' || ex.poids > 0) {
                    surchargeText += "+1 kg";
                } else if (ex.type === 'secs') {
                    surchargeText += "+5 secs";
                } else {
                    surchargeText += "+1 rep";
                }
                btnSurcharge.textContent = surchargeText;
            } else {
                btnSurcharge.style.display = 'none';
            }
        }

        function applySmartSurcharge() {
            triggerHaptic();
            const ex = currentWorkout.exercices[currentWorkout.currentExIndex];

            if (ex.type === 'poids' || ex.poids > 0) {
                ex.poids = (parseFloat(ex.poids || 0) + 1).toString();
                showSuccess("Charge augmentée de 1 kg.");
            } else if (ex.type === 'secs') {
                ex.valeur = (parseInt(ex.valeur) + 5).toString();
                showSuccess("Durée augmentée de 5 s.");
            } else {
                ex.valeur = (parseInt(ex.valeur) + 1).toString();
                showSuccess("Une répétition de plus.");
            }

            document.getElementById('btn-smart-surcharge').style.display = 'none'; // Hide after use
            renderWorkoutStep();
        }

        // Web API Integration (Wger)
        // La modale « Recherche Web API » a été remplacée par le navigateur de
        // catalogue (js/discover.js), l'API de recherche de wger n'existant plus.
        function openWebSearchModal() {
            openDiscover();
        }

        // Conservé pour compatibilité : l'import passe désormais par le
        // catalogue, qui fournit consignes, muscles et image (js/discover.js).
        function importWebExercise(apiId) {
            importCatalogueExercise(apiId);
        }
