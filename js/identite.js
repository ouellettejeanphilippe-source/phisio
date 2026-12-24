/**
 * Le vrai nom des exercices.
 *
 * Une feuille de physio décrit un mouvement avec ses propres mots (« Huit de
 * l'infini ») : aucune banque de données ne le retrouve sous ce nom. Ce fichier
 * relie chaque exercice de la feuille à son nom courant, le décortique
 * (position, gestes, ce qu'on doit sentir, erreurs) et pointe vers une
 * démonstration. Quand la feuille laisse un doute entre deux mouvements,
 * l'application pose la question au lieu de deviner.
 *
 * Les vidéos ont été retenues sur leur titre, leur description et leurs images
 * (décembre 2026) : ce sont des démonstrations, pas la prescription du physio.
 *
 * Forme d'une fiche :
 *   cle       identifiant stable, mémorisé dans ex.identite.cle
 *   noms      noms de la feuille qui mènent à cette fiche
 *   question  présente seulement si la feuille est ambiguë
 *   options   mouvements possibles, le plus probable d'abord :
 *             { nom, en, aussi[], quand, video: [id, titre, chaîne] }
 *   pos, zones, gestes_cles   critères de l'assistant « Retrouver un nom »
 */

const IDENTITE_POSITIONS = {
    assis: 'Assis', debout: 'Debout', dos: 'Couché sur le dos', ventre: 'Couché sur le ventre',
    cote: 'Sur le côté', quatre: 'À quatre pattes', genou: 'À genoux', planche: 'En planche'
};

const IDENTITE_ZONES = {
    cou: 'Cou', epaules: 'Épaules, omoplates', thorax: 'Haut du dos', bas_dos: 'Bas du dos, bassin',
    ventre: 'Abdominaux', pelvien: 'Plancher pelvien', hanches: 'Hanches, fessiers', jambes: 'Jambes',
    poitrine: 'Poitrine'
};

const IDENTITE_GESTES = {
    cercle: 'Tracer un cercle ou un huit', tourner: 'Tourner', pencher: 'Basculer, arrondir, cambrer',
    lever: 'Lever un bras ou une jambe', tirer: 'Tirer, serrer', pousser: 'Pousser, fléchir',
    tenir: 'Tenir sans bouger', etirer: 'Étirer'
};

const IDENTITES = [
    {
        cle: 'huit-thoracique',
        noms: ["Huit de l'infini", "Huit de l'infini, coudes tenus", 'Huit infini', 'Les huit infinis'],
        pos: ['assis', 'debout'], zones: ['thorax'], gestes_cles: ['cercle', 'tourner'],
        pourquoi: "Bras croisés et coudes qui tracent un huit : c'est l'exercice de mobilité thoracique « Figure-of-8 ». Il se fait avec un 8 debout, puis avec un 8 couché (∞), celui de votre feuille.",
        position: 'Assis, bras croisés comme pour vous serrer dans vos bras, une main sur chaque coude, coudes vers l\'avant.',
        etapes: [
            'Imaginez un grand ∞ dessiné devant votre poitrine.',
            'Suivez-le avec la pointe des coudes : montez en tournant vers un côté, redescendez, repassez par le centre.',
            'Continuez de l\'autre côté sans vous arrêter au milieu.',
            'Agrandissez le tracé peu à peu, puis changez de sens.'
        ],
        sentir: 'Le mouvement part du milieu du dos, entre les omoplates.',
        eviter: 'Bouger seulement les bras, ou laisser le bassin tourner avec le tronc.',
        options: [
            {
                nom: 'Huit thoracique', en: 'Thoracic figure-of-8',
                aussi: ['Figure-of-8 thoracic spine mobility', 'Seated thoracic figure 8', 'Huit couché du tronc'],
                quand: 'Ce sont les coudes qui dessinent le huit.',
                video: ['EFr8S-4UGU8', '86. Figure-of-8 - Thoracic Spine Mobility Exercise', 'Northallerton Osteopaths at Hale House']
            },
            {
                nom: 'Huit du bassin sur ballon', en: 'Seated Swiss ball pelvic figure 8',
                aussi: ['Figure-of-8 hip rotation on Swiss ball'],
                quand: 'C\'est le bassin qui dessine le huit, le haut du corps ne bouge pas.',
                video: ['QUfLLZo_HkA', "Spine & Ab Wall - Seated Swiss Ball Pelvic Figure 8's", 'Kenny Muir']
            }
        ]
    },
    {
        cle: 'cercles-bassin',
        noms: ['Rotation des hanches assis', 'Rotations du bassin assis'],
        pos: ['assis'], zones: ['bas_dos', 'hanches'], gestes_cles: ['cercle', 'tourner'],
        pourquoi: 'Votre bassin bouge d\'avant en arrière : c\'est une bascule, comme sur votre feuille de février 2026. En rond, ce seraient des cercles.',
        position: 'Assis sur le ballon ou une chaise ferme, pieds à plat écartés de la largeur du bassin.',
        etapes: [
            'Gardez le haut du corps droit et tranquille.',
            'Dessinez un cercle avec le bassin : avant, côté, arrière, autre côté.',
            'Faites la moitié des répétitions dans un sens, puis l\'autre moitié.'
        ],
        sentir: 'Le bas du dos et le bassin se délient, sans forcer.',
        eviter: 'Compenser en balançant les épaules.',
        options: [
            {
                nom: 'Bascule du bassin assis sur ballon', en: 'Seated pelvic tilt on Swiss ball',
                aussi: ['Anterior and posterior pelvic tilt on ball'],
                quand: 'Il bascule d\'avant en arrière : le bas du dos se creuse, puis s\'arrondit.',
                etapes: ['Basculez le bassin vers l\'avant : le bas du dos se creuse.', 'Basculez-le vers l\'arrière : le bas du dos s\'arrondit.', 'Passez lentement de l\'un à l\'autre, le haut du corps tranquille.'],
                video: ['Y2TLxsGVcU4', 'How to do a pelvic tilt sitting on a Swiss ball', 'Rehab My Patient']
            },
            {
                nom: 'Cercles du bassin assis', en: 'Seated pelvic circles',
                aussi: ['Swiss ball hip circles', 'Cercles de hanches sur ballon'],
                quand: 'Il fait des cercles, comme avec un cerceau.',
                video: ['6yyVV7OJwwE', 'Swiss Ball Hip Circles - Ask Doctor Jo', 'AskDoctorJo']
            },
            {
                nom: 'Rotation de hanche assis', en: 'Seated hip internal and external rotation',
                aussi: ['Seated hip rotation'],
                quand: 'Il reste fixe ; le pied part vers l\'extérieur puis vers l\'intérieur.',
                position: 'Assis, cuisse posée, genou plié à angle droit.',
                etapes: ['Gardez le genou en place.', 'Écartez le pied vers l\'extérieur, puis ramenez-le vers l\'intérieur.', 'Changez de jambe.'],
                sentir: 'La cuisse pivote dans la hanche.', eviter: 'Soulever la fesse ou pencher le tronc.'
            }
        ]
    },
    {
        cle: 'bascule-bassin',
        noms: ['Bascules du bassin assis', 'Bascule du bassin'],
        pos: ['assis'], zones: ['bas_dos', 'pelvien'], gestes_cles: ['pencher'],
        pourquoi: 'Basculer le bassin d\'avant en arrière en position assise porte partout le même nom.',
        position: 'Assis bien droit sur les deux os des fesses, pieds à plat.',
        etapes: ['Basculez le bassin vers l\'avant : le bas du dos se creuse.', 'Basculez-le vers l\'arrière : le bas du dos s\'arrondit.', 'Passez lentement de l\'un à l\'autre.'],
        sentir: 'Vous roulez sur les os des fesses.',
        eviter: 'Se pencher avec tout le tronc.',
        options: [{
            nom: 'Bascule du bassin assis', en: 'Seated pelvic tilt',
            aussi: ['Anterior and posterior pelvic tilt', 'Antéversion et rétroversion du bassin'],
            video: ['SlzYz7SQns4', 'Seated pelvic tilt', 'Royal Free London NHS Foundation Trust']
        }]
    },
    {
        cle: 'extension-dos-arriere',
        noms: ["Étirement du dos vers l'arrière"],
        pos: ['assis', 'debout'], zones: ['thorax', 'bas_dos'], gestes_cles: ['pencher', 'etirer'],
        pourquoi: 'Assis, c\'est le haut du dos qui part vers l\'arrière pour ouvrir la cage thoracique : une extension thoracique.',
        position: 'Assis sur une chaise à dossier bas, dos contre le dossier.',
        etapes: ['Grandissez-vous.', 'Ouvrez la poitrine vers le plafond en passant doucement le haut du dos par-dessus le dossier.', 'Revenez lentement au centre.'],
        sentir: 'Une ouverture à l\'avant des côtes, une flexion au milieu du dos.',
        eviter: 'Casser la nuque ou creuser seulement le bas du dos.',
        options: [
            {
                nom: 'Extension thoracique assise', en: 'Seated thoracic extension',
                aussi: ['Thoracic extension over chair'],
                quand: 'Assis, c\'est le haut du dos qui part vers l\'arrière.',
                video: ['kCoTeRB8c-g', 'Seated Thoracic Extension - Ask Doctor Jo', 'AskDoctorJo']
            },
            {
                nom: 'Extension du dos debout', en: 'Standing back extension',
                aussi: ['McKenzie standing extension', 'Extension lombaire debout'],
                quand: 'Debout, mains sur les hanches, tout le dos part vers l\'arrière.',
                position: 'Debout, pieds écartés, mains dans le bas du dos.',
                etapes: ['Gardez les genoux tendus.', 'Penchez-vous doucement vers l\'arrière en vous appuyant sur vos mains.', 'Revenez lentement.'],
                sentir: 'Une extension douce du bas du dos.', eviter: 'Plier les genoux ou retenir sa respiration.'
            }
        ]
    },
    {
        cle: 'extension-coudes-leves',
        noms: ['Extension neutre du dos, coudes levés'],
        pos: ['assis'], zones: ['thorax'], gestes_cles: ['pencher', 'lever'],
        pourquoi: 'Redresser le dos en levant les coudes, mains à la nuque, est une extension thoracique active.',
        position: 'Assis, dos relâché, pieds à plat, mains à la nuque.',
        etapes: ['Redressez le dos jusqu\'à la position neutre, sans aller plus loin.', 'Levez les coudes en même temps.', 'Redescendez lentement.'],
        sentir: 'Le milieu du dos travaille et la poitrine s\'ouvre.',
        eviter: 'Dépasser la position neutre en creusant le bas du dos.',
        options: [
            {
                nom: 'Extension thoracique assise, mains à la nuque', en: 'Seated thoracic extension, hands behind neck',
                aussi: ['Seated thoracic extension'],
                quand: 'Vos mains sont derrière la nuque ou la tête.',
                video: ['d-imeriuQbk', 'How to Perform a Seated Thoracic Extension Exercise [Improve Back Pain]', 'Mt Hope Chiropractic and Wellness']
            },
            {
                nom: 'Extension thoracique assise, bras croisés', en: 'Seated thoracic extension with arms crossed',
                aussi: ['Seated thoracic extension, elbow lift'],
                quand: 'Vous tenez vos coudes, comme pour le huit.',
                position: 'Assis, dos relâché, pieds à plat, une main sur chaque coude.'
            }
        ]
    },
    {
        cle: 'kegel-souffle',
        noms: ['Exercice de Kegel avec Expiration', 'Kegel couché', 'Kegel'],
        pos: ['assis', 'dos'], zones: ['pelvien'], gestes_cles: ['tirer', 'tenir'],
        pourquoi: 'Contracter le plancher pelvien, puis le relâcher : ce sont les exercices de Kegel, ici calés sur la respiration.',
        position: 'Assis ou couché, ventre, fesses et cuisses détendus.',
        etapes: ['Inspirez par le nez, plancher pelvien relâché.', 'Expirez par la bouche en serrant et en remontant, comme pour retenir un gaz.', 'Relâchez complètement en inspirant.'],
        sentir: 'Une remontée vers l\'intérieur, puis un vrai relâchement.',
        eviter: 'Serrer les fesses, pousser vers le bas ou bloquer le souffle.',
        options: [{
            nom: 'Exercice de Kegel', en: 'Kegel exercise (pelvic floor contraction)',
            aussi: ['Pelvic floor exercise', 'Contraction du plancher pelvien', 'Exercice périnéal'],
            video: ['JFJtUtKQCuM', 'How to do pelvic floor exercises | NHS', 'NHS']
        }]
    },
    {
        cle: 'equilibre-ballon',
        noms: ['Équilibre sur ballon de stabilité', 'Équilibre assis sur ballon'],
        pos: ['assis'], zones: ['ventre', 'bas_dos'], gestes_cles: ['tenir', 'lever'],
        pourquoi: 'S\'asseoir et tenir sur le ballon, puis lever un pied : la progression s\'appelle « marche assise sur ballon ».',
        position: 'Assis au centre du ballon, pieds à plat, dos long.',
        etapes: ['Trouvez votre équilibre et respirez.', 'Pour progresser, décollez un talon, puis un pied.', 'Reposez et changez de côté.'],
        sentir: 'Le ventre travaille pour garder le ballon immobile.',
        eviter: 'S\'affaisser ou bloquer le souffle.',
        options: [{
            nom: 'Équilibre assis sur ballon', en: 'Seated stability ball balance',
            aussi: ['Seated marches on stability ball', 'Swiss ball sitting balance'],
            video: ['49OjxSjRUtI', 'Seated Marches on Stability Ball', 'In Motion Integrative Physical Therapy']
        }]
    },
    {
        cle: 'wall-angel',
        noms: ['Glissement des bras au mur'],
        pos: ['assis', 'debout'], zones: ['epaules', 'thorax'], gestes_cles: ['lever'],
        pourquoi: 'Dos au mur, bras en chandelier qui glissent vers le haut : c\'est l\'« ange au mur », ici en version assise.',
        position: 'Assis au sol, fesses, dos et tête contre le mur, menton rentré.',
        etapes: ['Placez coudes et poignets contre le mur, coudes à 90 degrés.', 'Glissez les bras vers le haut sans décoller du mur.', 'Redescendez en rapprochant les omoplates.'],
        sentir: 'Le travail se fait entre les omoplates.',
        eviter: 'Décoller le bas du dos ou les poignets pour monter plus haut.',
        options: [{
            nom: 'Ange au mur assis', en: 'Seated wall angel',
            aussi: ['Wall angel', 'Wall slide'],
            video: ['Rz9_io_eLpw', 'Seated Wall Angels', 'The Active Life']
        }]
    },
    {
        cle: 'prone-y',
        noms: ['Rétraction des omoplates (Bras hauts)'],
        pos: ['ventre'], zones: ['epaules', 'thorax'], gestes_cles: ['lever', 'tirer'],
        pourquoi: 'Sur le ventre, bras allongés au-dessus de la tête et pouces au plafond : le corps forme un Y.',
        position: 'Couché sur le ventre, front au sol, bras allongés vers le haut, pouces vers le plafond.',
        etapes: ['Abaissez et rapprochez les omoplates.', 'Décollez les coudes et les mains.', 'Redescendez lentement.'],
        sentir: 'Le bas des trapèzes, sous les omoplates.',
        eviter: 'Hausser les épaules vers les oreilles.',
        options: [{
            nom: 'Élévation en Y sur le ventre', en: 'Prone Y raise',
            aussi: ['Prone V-raise', 'Lower trapezius raise'],
            video: ['juoKsTqy77E', 'Y-Raise A.K.A. Prone V-Raise - Lower Trapezius Strengthening Exercise', 'PhysioExercise']
        }]
    },
    {
        cle: 'prone-retraction',
        noms: ['Rétraction des omoplates (Mains à la tête)'],
        pos: ['ventre'], zones: ['epaules', 'thorax'], gestes_cles: ['lever', 'tirer'],
        pourquoi: 'Seuls les coudes se soulèvent, mains à la tête : c\'est une rétraction scapulaire sur le ventre.',
        position: 'Couché sur le ventre, mains derrière la tête, front près du sol.',
        etapes: ['Rapprochez les omoplates.', 'Soulevez les coudes sans lever la poitrine.', 'Relâchez lentement.'],
        sentir: 'Le milieu du dos se resserre.',
        eviter: 'Tirer sur la nuque avec les mains.',
        options: [{
            nom: 'Rétraction scapulaire sur le ventre, mains à la tête', en: 'Prone scapular retraction, hands behind head',
            aussi: ['Prone scapula retraction'],
            video: ['Orv0iXqRhS4', 'Prone Scapula Retraction - Hands Behind Head #posture', 'Pivot Sports Performance']
        }]
    },
    {
        cle: 'prone-w',
        noms: ['Rétraction des omoplates (Bras en W)'],
        pos: ['ventre'], zones: ['epaules', 'thorax'], gestes_cles: ['lever', 'tirer'],
        pourquoi: 'Coudes pliés, les bras dessinent un W : le nom vient de cette forme.',
        position: 'Couché sur le ventre, coudes pliés à 90 degrés, pouces vers le haut.',
        etapes: ['Serrez les omoplates.', 'Soulevez ensemble les coudes et les mains.', 'Redescendez lentement.'],
        sentir: 'L\'arrière des épaules et l\'espace entre les omoplates.',
        eviter: 'Lever les mains plus haut que les coudes.',
        options: [{
            nom: 'Élévation en W sur le ventre', en: 'Prone W raise', aussi: ['Prone W'],
            video: ['RJ1p_u85KWw', 'Prone "W" exercise', 'Thrive Physical Therapy']
        }]
    },
    {
        cle: 'side-plank-abduction',
        noms: ['Planche latérale avec extension et abduction'],
        pos: ['cote', 'planche'], zones: ['hanches', 'ventre'], gestes_cles: ['lever', 'tenir'],
        pourquoi: 'Appui sur le genou, jambe du dessus qui s\'écarte : l\'« abduction » de la feuille, c\'est cet écart.',
        position: 'Sur le côté, appui sur l\'avant-bras et le genou du dessous plié.',
        etapes: ['Soulevez le bassin pour aligner épaule, hanche et genou.', 'Levez la jambe du dessus vers le haut et un peu vers l\'arrière.', 'Tenez, orteils tournés vers le haut.'],
        sentir: 'Le côté de la fesse, en haut comme en bas.',
        eviter: 'Laisser le bassin tomber ou rouler vers l\'arrière.',
        options: [{
            nom: 'Planche latérale sur genou avec abduction de hanche', en: 'Bent-knee side plank with hip abduction',
            aussi: ['Modified side plank with hip abduction'],
            video: ['5pI640JDJzE', 'Bent knee side plank with hip abduction', 'Clinch Performance and Recovery']
        }]
    },
    {
        cle: 'side-plank-cercles',
        noms: ['Planche latérale avec cercles de jambe'],
        pos: ['cote', 'planche'], zones: ['hanches', 'ventre'], gestes_cles: ['cercle', 'lever'],
        pourquoi: 'Le même appui latéral, avec des cercles de jambe venus du Pilates.',
        position: 'Sur le côté, appui sur l\'avant-bras et le genou du dessous, jambe du dessus tendue.',
        etapes: ['Soulevez le bassin.', 'Tracez de petits cercles avec la jambe du dessus.', 'Changez de sens à mi-temps.'],
        sentir: 'Le côté de la fesse.',
        eviter: 'Faire de grands cercles qui font bouger le bassin.',
        options: [{
            nom: 'Planche latérale avec cercles de jambe', en: 'Side plank leg circles', aussi: ['Kneeling side plank leg circles'],
            video: ['xNA8oCH67TE', 'How to: Side Plank Leg Circles', 'Katharine OBrien']
        }]
    },
    {
        cle: 'curl-up',
        noms: ['Redressement assis partiel'],
        pos: ['dos'], zones: ['ventre'], gestes_cles: ['pencher', 'lever'],
        pourquoi: 'On ne monte que la tête et les épaules : c\'est un demi-redressement, pas un redressement assis complet.',
        position: 'Couché sur le dos, genoux pliés, menton rentré.',
        etapes: ['Expirez et décollez la tête puis les épaules.', 'Glissez les mains vers les genoux.', 'Redescendez en inspirant.'],
        sentir: 'Le haut des abdominaux.',
        eviter: 'Tirer le menton vers l\'avant ou pousser le ventre vers l\'extérieur.',
        options: [{
            nom: 'Demi-redressement assis', en: 'Partial curl-up', aussi: ['Curl-up', 'Crunch partiel', 'Partial sit-up'],
            video: ['s5qc8zy3hGs', 'Hands to Knees Curl Up Test', 'John Smith']
        }]
    },
    {
        cle: 'hollow-hold',
        noms: ['Maintien abdominal isométrique'],
        pos: ['dos'], zones: ['ventre'], gestes_cles: ['tenir'],
        pourquoi: 'Bas du dos écrasé au sol, épaules et pieds décollés : les gymnastes l\'appellent « hollow hold ».',
        position: 'Couché sur le dos, bas du dos collé au sol, nombril rentré.',
        etapes: ['Décollez les épaules.', 'Décollez les pieds de quelques centimètres.', 'Tenez en respirant.'],
        sentir: 'Tout l\'avant du ventre.',
        eviter: 'Laisser le bas du dos se creuser : montez alors les jambes ou pliez les genoux.',
        options: [{
            nom: 'Position creuse', en: 'Hollow body hold', aussi: ['Hollow hold'],
            video: ['jLxtFNO0r50', 'How to Do a Hollow Hold: A Guide from Physical Therapists', 'Hinge Health']
        }]
    },
    {
        cle: 'planche-extension-hanche',
        noms: ['Planche avec extension de la hanche'],
        pos: ['planche'], zones: ['ventre', 'hanches'], gestes_cles: ['lever', 'tenir'],
        pourquoi: 'Lever une jambe tendue vers l\'arrière, c\'est étendre la hanche.',
        position: 'En planche sur les avant-bras, corps droit.',
        etapes: ['Serrez la fesse d\'un côté.', 'Soulevez cette jambe tendue de quelques centimètres.', 'Tenez, reposez, changez de jambe.'],
        sentir: 'La fesse de la jambe levée et le ventre.',
        eviter: 'Cambrer pour lever la jambe plus haut.',
        options: [{
            nom: 'Planche avec extension de hanche', en: 'Forearm plank with hip extension', aussi: ['Plank leg lift'],
            video: ['w5jKfBtQ2zI', 'Forearm Plank with Hip Extension', 'Health by Science']
        }]
    },
    {
        cle: 'ytwl-elastique',
        noms: ['Série 5x5 Scapulaire (Y-U-T-W-I)'],
        pos: ['debout'], zones: ['epaules', 'thorax'], gestes_cles: ['lever', 'tirer'],
        pourquoi: 'Les bras forment des lettres. La série la plus connue est « Y-T-W-L » ; la vôtre ajoute le U et le I. « 5x5 » est le dosage, pas le nom.',
        position: 'Debout, élastique tendu entre les mains, omoplates basses.',
        etapes: ['Formez un Y, tenez 3 secondes, relâchez.', 'Faites de même avec le U, le T, le W et le I.', 'Recommencez la série.'],
        sentir: 'Le contour des omoplates.',
        eviter: 'Hausser les épaules quand la fatigue arrive.',
        options: [{
            nom: 'Série Y-T-W à l\'élastique', en: 'Banded YTWL scapular series', aussi: ['YTWL shoulder exercise', 'Y-T-W-I'],
            video: ['VCHwZgGPJJA', 'YTWL Shoulder Exercise (with Resistance Band)', 'Alpha Chiropractic & Physical Therapy']
        }]
    },
    {
        cle: 'quadruped-iyt',
        noms: ['Mouvement I-Y-T à quatre pattes'],
        pos: ['quatre'], zones: ['epaules'], gestes_cles: ['lever'],
        pourquoi: 'Mêmes lettres que la série à l\'élastique, un bras à la fois, en appui.',
        position: 'À quatre pattes, mains sous les épaules, dos plat.',
        etapes: ['Levez un bras droit devant (I).', 'Puis en diagonale (Y).', 'Puis sur le côté (T). Changez de bras.'],
        sentir: 'Les deux épaules : celle qui lève et celle qui porte.',
        eviter: 'Tourner le tronc pour lever plus haut.',
        options: [{
            nom: 'I-Y-T à quatre pattes', en: 'Quadruped Y-T-I', aussi: ['Quadruped IYT raise'],
            video: ['xq_i7wtWWTE', 'BIPI 10 - Tuesday A4 Scapular Stabilizers: Quadruped Y-T-I (Glove and Ball)', 'Baseball Injury & Performance Initiative']
        }]
    },
    {
        cle: 'oiseau',
        noms: ['Élévations latérales tronc penché'],
        pos: ['debout'], zones: ['epaules', 'thorax'], gestes_cles: ['lever'],
        pourquoi: 'En salle, on l\'appelle « l\'oiseau », à cause des bras qui s\'ouvrent comme des ailes.',
        position: 'Debout, genoux fléchis, tronc penché, dos droit, un poids dans chaque main.',
        etapes: ['Ouvrez les bras sur les côtés jusqu\'à hauteur des épaules.', 'Serrez les omoplates.', 'Redescendez lentement.'],
        sentir: 'L\'arrière des épaules.',
        eviter: 'Avancer la tête ou donner de l\'élan.',
        options: [{
            nom: 'Oiseau', en: 'Bent-over reverse fly', aussi: ['Bent-over lateral raise', 'Rear delt fly', 'Écarté inversé'],
            video: ['so2Nr_lyjUo', 'Bent-over Reverse Fly - Cousin Physical Therapy', 'Cousin Physical Therapy']
        }]
    },
    {
        cle: 'ecarte-ballon',
        noms: ['Stabilisation avec adduction horizontale'],
        pos: ['dos'], zones: ['poitrine', 'hanches'], gestes_cles: ['pousser', 'tenir'],
        pourquoi: '« Adduction horizontale », c\'est refermer les bras devant soi : l\'écarté aux haltères, fait en pont sur le ballon.',
        position: 'Haut du dos sur le ballon, bassin levé, corps droit des genoux aux épaules.',
        etapes: ['Tenez les poids au-dessus de la poitrine.', 'Ouvrez les bras sur les côtés, coudes un peu fléchis.', 'Refermez en gardant le bassin haut.'],
        sentir: 'La poitrine travaille et les fesses tiennent le pont.',
        eviter: 'Laisser descendre le bassin.',
        options: [{
            nom: 'Écarté aux haltères sur ballon', en: 'Stability ball dumbbell fly', aussi: ['Swiss ball chest fly'],
            video: ['_j1kgyF3vzU', 'Stability Ball Dumbbell Fly', 'Forge Fitness + Performance']
        }]
    },
    {
        cle: 'auto-grandissement',
        noms: ['Auto-grandissement postural'],
        pos: ['debout', 'assis'], zones: ['cou', 'thorax'], gestes_cles: ['tenir', 'etirer'],
        pourquoi: 'C\'est bien le terme des physios ; en anglais, « axial elongation ». La vidéo le montre assis, le principe est le même debout.',
        position: 'Debout, poids réparti sur les deux pieds, bras relâchés.',
        etapes: ['Imaginez une ficelle qui tire le sommet du crâne vers le plafond.', 'Allongez la nuque, menton légèrement rentré.', 'Tenez en respirant normalement.'],
        sentir: 'La colonne s\'allonge, sans raideur.',
        eviter: 'Lever le menton ou bomber le torse.',
        options: [{
            nom: 'Auto-grandissement', en: 'Axial elongation', aussi: ['Axial extension', 'Auto-élongation axiale'],
            video: ['K1RlWQwSK7U', 'Axial Elongation Sitting', 'Congruency Therapy & Wellness']
        }]
    },
    {
        cle: 'extension-elastique',
        noms: ['Extension et rétraction avec élastique'],
        pos: ['debout'], zones: ['epaules', 'thorax'], gestes_cles: ['tirer'],
        pourquoi: 'Coudes tendus, le bras recule d\'un bloc : c\'est une extension d\'épaule. Coudes pliés, ce serait un tirage.',
        position: 'Debout face à l\'élastique fixé devant vous.',
        etapes: ['Abaissez les épaules.', 'Tirez les mains vers l\'arrière, bras tendus, jusqu\'aux hanches.', 'Collez les omoplates, puis revenez lentement.'],
        sentir: 'L\'arrière des épaules et les omoplates.',
        eviter: 'Monter les épaules ou cambrer.',
        options: [
            {
                nom: 'Extension d\'épaule à l\'élastique', en: 'Resistance band shoulder extension',
                aussi: ['Banded straight-arm pull back'],
                quand: 'Les coudes restent tendus.',
                video: ['aqjE4ABVxOQ', 'How to Do a Shoulder Extension with Resistance - Neutral | Medbridge', 'Medbridge']
            },
            {
                nom: 'Tirage horizontal à l\'élastique', en: 'Standing resistance band row',
                aussi: ['Scapular row', 'Rowing à l\'élastique'],
                quand: 'Les coudes se plient et reculent le long du corps.',
                etapes: ['Abaissez les épaules.', 'Tirez les coudes vers l\'arrière, près du corps.', 'Collez les omoplates, puis revenez lentement.'],
                video: ['lpdpeHNEMIE', 'Get Healthier Shoulders and reduce Pain with Scapular Rows for better Retraction', 'Rehab Hero']
            }
        ]
    },
    {
        cle: 'souleve-une-jambe',
        noms: ['Toucher les orteils sur une jambe'],
        pos: ['debout'], zones: ['jambes', 'hanches'], gestes_cles: ['pencher'],
        pourquoi: 'Se pencher dos droit sur une jambe et revenir avec les ischio-jambiers, c\'est un soulevé de terre sur une jambe.',
        position: 'Debout sur une jambe, genou à peine fléchi.',
        etapes: ['Reculez les fesses et penchez le tronc, dos droit.', 'Descendez la main vers le sol, l\'autre jambe s\'allonge derrière.', 'Remontez en poussant dans le talon.'],
        sentir: 'L\'arrière de la cuisse et la fesse de la jambe d\'appui.',
        eviter: 'Arrondir le dos pour toucher le sol.',
        options: [{
            nom: 'Soulevé de terre sur une jambe, sans charge', en: 'Single-leg toe touch (single-leg deadlift)',
            aussi: ['Single-leg RDL', 'Single-leg deadlift'],
            video: ['AHBqXK5ytFs', "One leg toe touch 'single leg deadlift'", 'Peak Performance Physical Therapy']
        }]
    },
    {
        cle: 'squat-bulgare',
        noms: ['Squat bulgare (Pied arrière élevé)'],
        pos: ['debout'], zones: ['jambes', 'hanches'], gestes_cles: ['pousser'],
        pourquoi: 'C\'est déjà son nom courant.',
        position: 'En fente, pied arrière posé sur une marche.',
        etapes: ['Descendez en fléchissant les deux genoux.', 'Gardez le poids au milieu du pied avant.', 'Remontez en poussant dans ce pied.'],
        sentir: 'La cuisse et la fesse de la jambe avant.',
        eviter: 'Basculer le poids vers l\'avant.',
        options: [{
            nom: 'Squat bulgare', en: 'Bulgarian split squat', aussi: ['Rear-foot-elevated split squat', 'Fente bulgare'],
            video: ['giBi3tbyL0k', 'Bulgarian Split Squat', 'Uplifted Movement & Performance Therapy']
        }]
    },
    {
        cle: 'planche',
        noms: ['Planche abdominale classique', 'Challenge Planche abdominale (2 minutes)', 'Planche'],
        pos: ['planche'], zones: ['ventre'], gestes_cles: ['tenir'],
        pourquoi: 'C\'est la planche sur les avant-bras, le gainage de base.',
        position: 'Appui sur les avant-bras et les orteils, coudes sous les épaules.',
        etapes: ['Soulevez le bassin pour former une ligne droite.', 'Rentrez le menton, serrez le ventre et les fesses.', 'Tenez en respirant.'],
        sentir: 'Le ventre, sans tension dans le bas du dos.',
        eviter: 'Laisser le bassin descendre.',
        options: [{
            nom: 'Planche sur les avant-bras', en: 'Forearm plank', aussi: ['Front plank', 'Gainage ventral'],
            video: ['3QZlgJ40LfU', 'Demonstration of a Forearm Plank', 'Hospital for Special Surgery']
        }]
    },
    {
        cle: 'pompes-deficit',
        noms: ['Pompes sur genoux (Amplitude de mouvement augmentée)'],
        pos: ['planche', 'genou'], zones: ['poitrine', 'epaules'], gestes_cles: ['pousser'],
        pourquoi: 'Les mains surélevées permettent de descendre plus bas que le sol : on parle de pompes « en déficit ».',
        position: 'Appui sur les genoux, mains sur deux haltères stables.',
        etapes: ['Alignez la tête, le bassin et les genoux.', 'Descendez d\'un bloc entre les haltères.', 'Repoussez sans casser la ligne.'],
        sentir: 'La poitrine et l\'arrière des bras.',
        eviter: 'Des haltères ronds qui roulent.',
        options: [{
            nom: 'Pompes en déficit sur les genoux', en: 'Kneeling deficit push-up', aussi: ['Deficit push-up on dumbbells'],
            video: ['H8YnZtp905A', 'Deficit Push-up On Dumbbells (Knees)', 'OFFSITE Fitness']
        }]
    },
    {
        cle: 'extension-ventre',
        noms: ['Renforcement en extension (Prone)'],
        pos: ['ventre'], zones: ['thorax', 'bas_dos'], gestes_cles: ['lever', 'pencher'],
        pourquoi: '« Prone » veut dire « couché sur le ventre » en anglais. Ici, la poitrine se soulève, pas seulement les coudes.',
        position: 'Couché sur le ventre, mains derrière la tête, menton rentré.',
        etapes: ['Rapprochez les omoplates.', 'Soulevez la poitrine, pieds au sol.', 'Redescendez lentement.'],
        sentir: 'Le milieu du dos.',
        eviter: 'Creuser le bas du dos ou tirer sur la nuque.',
        options: [{
            nom: 'Extension thoracique sur le ventre', en: 'Prone thoracic extension, hands behind head',
            aussi: ['Prone back extension'],
            video: ['3-tfNLcg5cQ', 'Prone Thoracic Extension   Hands Behind Head', 'A1Physios']
        }]
    },
    {
        cle: 'enfiler-aiguille',
        noms: ["Enfiler l'aiguille (Rotation thoracique)"],
        pos: ['quatre'], zones: ['thorax'], gestes_cles: ['tourner'],
        pourquoi: 'C\'est la traduction exacte de son nom anglais.',
        position: 'À quatre pattes, mains sous les épaules.',
        etapes: ['Glissez une main sous le corps, épaule vers le sol.', 'Revenez et ouvrez ce bras vers le plafond.', 'Suivez la main du regard.'],
        sentir: 'Une rotation entre les omoplates.',
        eviter: 'Laisser le bassin partir sur le côté.',
        options: [{
            nom: 'Enfiler l\'aiguille', en: 'Thread the needle', aussi: ['Quadruped thoracic rotation'],
            video: ['XDjjvLAPqpY', 'Quadruped Thoracic Rotation Thread the Needle - HomeCEU', 'HomeCEU']
        }]
    },
    {
        cle: 'etirement-trapeze',
        noms: ['Étirement du muscle trapèze supérieur'],
        pos: ['assis', 'debout'], zones: ['cou'], gestes_cles: ['etirer', 'pencher'],
        pourquoi: 'Main dans le dos et tête inclinée : c\'est l\'étirement classique du trapèze supérieur.',
        position: 'Assis ou debout, un bras derrière le dos pour abaisser l\'épaule.',
        etapes: ['Inclinez la tête du côté opposé.', 'Tournez-la légèrement.', 'Tenez en respirant, puis changez de côté.'],
        sentir: 'Un étirement entre le cou et l\'épaule.',
        eviter: 'Tirer fort sur la tête.',
        options: [{
            nom: 'Étirement du trapèze supérieur', en: 'Upper trapezius stretch', aussi: ['Upper trap stretch'],
            video: ['aMQzT5na3YI', 'Upper Trap Stretch | B3 Physical Therapy', 'Cara Giusti, PT, DPT']
        }]
    },
    {
        cle: 'etirement-elevateur',
        noms: ["Étirement de l'élévateur de l'omoplate"],
        pos: ['assis', 'debout'], zones: ['cou', 'epaules'], gestes_cles: ['etirer', 'tourner'],
        pourquoi: 'Le muscle s\'appelle « levator scapulae » : c\'est sous ce nom latin qu\'on trouve l\'exercice.',
        position: 'Assis, une main derrière la fesse.',
        etapes: ['Tournez la tête à 45 degrés du côté opposé.', 'Regardez vers votre aisselle.', 'Guidez doucement avec l\'autre main, puis changez de côté.'],
        sentir: 'Un étirement à l\'arrière du cou, vers l\'omoplate.',
        eviter: 'Hausser l\'épaule du côté étiré.',
        options: [{
            nom: 'Étirement de l\'élévateur de la scapula', en: 'Levator scapulae stretch', aussi: ['Levator scapula stretch', 'Étirement de l\'angulaire'],
            video: ['GSoXPJRnR6E', 'Levator Scapula Stretch - Ask Doctor Jo', 'AskDoctorJo']
        }]
    },
    {
        cle: 'bird-dog',
        noms: ['Mouvement Bird-Dog (Oiseau-Chien)'],
        pos: ['quatre'], zones: ['ventre', 'bas_dos', 'hanches'], gestes_cles: ['lever', 'tenir'],
        pourquoi: 'On le trouve partout sous son nom anglais.',
        position: 'À quatre pattes, dos plat.',
        etapes: ['Tendez un bras devant et la jambe opposée derrière.', 'Tenez un instant sans bouger le bassin.', 'Revenez et changez de côté.'],
        sentir: 'Le ventre et le dos qui stabilisent.',
        eviter: 'Cambrer ou lever la jambe trop haut.',
        options: [{
            nom: 'Bird-dog', en: 'Bird dog', aussi: ['Quadruped arm and leg raise', 'Oiseau-chien'],
            video: ['ww-6lRXvI9Y', 'Physical Therapy - Bird Dog Exercise', 'ChoosePT']
        }]
    },
    {
        cle: 'ytw-ballon',
        noms: ['Série Y-U-T-W-I sur ballon de stabilité'],
        pos: ['ventre'], zones: ['epaules', 'thorax'], gestes_cles: ['lever', 'tirer'],
        pourquoi: 'La série des lettres, couché sur le ballon. On la trouve surtout sous « stability ball YTW ».',
        position: 'Ventre sur le ballon, orteils au sol, nuque longue.',
        etapes: ['Formez chaque lettre avec les bras.', 'Marquez un arrêt en haut.', 'Redescendez lentement avant la suivante.'],
        sentir: 'Le haut du dos et les omoplates.',
        eviter: 'Relever la tête.',
        options: [{
            nom: 'Série Y-T-W sur ballon', en: 'Stability ball YTW', aussi: ['Swiss ball I-Y-T', 'Physioball Y, T, W'],
            video: ['ieoUJFR4lT0', 'Stability Ball YTW', 'Olympia Fitness and Performance']
        }]
    },
    {
        cle: 'happy-baby',
        noms: ['Happy Baby'],
        pos: ['dos'], zones: ['pelvien', 'hanches', 'bas_dos'], gestes_cles: ['etirer', 'tenir'],
        pourquoi: 'C\'est une posture de yoga : Ananda Balasana, le « bébé heureux ».',
        position: 'Couché sur le dos, genoux ouverts vers les aisselles.',
        etapes: ['Attrapez vos pieds, vos chevilles ou l\'arrière des cuisses.', 'Laissez les genoux descendre, dos au sol.', 'Respirez vers le bassin et relâchez.'],
        sentir: 'L\'intérieur des cuisses et le plancher pelvien se détendent.',
        eviter: 'Tirer au point de décoller le bas du dos.',
        options: [{
            nom: 'Posture du bébé heureux', en: 'Happy baby pose', aussi: ['Ananda Balasana'],
            video: ['DsuQQMzFU-4', 'How to Do the Happy Baby Pose: A Guide from Physical Therapists', 'Hinge Health']
        }]
    },
    {
        cle: 'child-pose',
        noms: ["Child's pose", "Posture de l'enfant"],
        pos: ['genou'], zones: ['bas_dos', 'pelvien', 'hanches'], gestes_cles: ['etirer', 'tenir'],
        pourquoi: 'C\'est une posture de yoga : Balasana, la posture de l\'enfant.',
        position: 'À genoux, fesses vers les talons.',
        etapes: ['Penchez-vous et allongez les bras devant.', 'Posez le front.', 'Respirez dans le dos et le bassin.'],
        sentir: 'Tout le dos s\'allonge.',
        eviter: 'Forcer sur les genoux : glissez un coussin si besoin.',
        options: [{
            nom: 'Posture de l\'enfant', en: "Child's pose", aussi: ['Balasana'],
            video: ['3lLSJeqnBkg', 'How To: Childs Pose', 'The Vagina Whisperer']
        }]
    },
    {
        cle: 'chevalier',
        noms: ['Étirement en chevalier'],
        pos: ['genou'], zones: ['hanches', 'jambes'], gestes_cles: ['etirer'],
        question: 'Où est votre pied avant ?',
        pourquoi: '« Position du chevalier servant », c\'est un genou au sol. L\'aine est entre les deux muscles possibles : c\'est la direction du pied avant qui les départage.',
        position: 'Un genou au sol, l\'autre pied à plat devant.',
        etapes: ['Serrez la fesse du côté du genou au sol.', 'Avancez le bassin sans cambrer.', 'Tenez en respirant, puis changez de côté.'],
        sentir: 'L\'avant de la hanche du côté du genou au sol.',
        eviter: 'Creuser le bas du dos.',
        options: [
            {
                nom: 'Étirement du psoas en chevalier servant', en: 'Half-kneeling hip flexor stretch',
                aussi: ['Kneeling hip flexor stretch', 'Étirement des fléchisseurs de hanche'],
                quand: 'Il est droit devant. Ça tire dans le pli de l\'aine, du côté du genou au sol.',
                video: ['mzPvzMivukw', 'Back Exercises to Strengthen and Stretch (Half-Kneeling Hip Flexor Stretch) | HSS', 'Hospital for Special Surgery']
            },
            {
                nom: 'Étirement des adducteurs, un genou au sol', en: 'Half-kneeling adductor stretch',
                aussi: ['Adductor rock back'],
                quand: 'Il est ouvert sur le côté. Ça tire dans l\'aine et l\'intérieur de la cuisse, du côté du pied ouvert.',
                position: 'Un genou au sol, l\'autre pied ouvert sur le côté.',
                etapes: ['Gardez le dos long.', 'Déplacez doucement le bassin vers le pied ouvert.', 'Tenez en respirant, puis changez de côté.'],
                sentir: 'L\'intérieur de la cuisse ouverte.', eviter: 'Laisser le genou rentrer vers l\'intérieur.',
                video: ['BxNKK1Ic0Vk', 'Half Kneeling Adductor Stretch', 'Nick Brattain']
            }
        ]
    },
    {
        cle: 'lever-jambes',
        noms: ['Respirations avec lever de jambes'],
        pos: ['dos'], zones: ['ventre', 'pelvien'], gestes_cles: ['lever'],
        pourquoi: 'Lever les deux jambes à la verticale en expirant est un classique des abdominaux. Une jambe à la fois en est la version plus facile.',
        position: 'Couché sur le dos, jambes allongées, bas du dos au sol.',
        etapes: ['Inspirez pour vous préparer.', 'Expirez et montez les deux jambes à la verticale.', 'Redescendez en inspirant, sans creuser le dos.'],
        sentir: 'Le bas du ventre.',
        eviter: 'Laisser le ventre pousser vers l\'extérieur ou le dos se creuser.',
        options: [
            {
                nom: 'Lever des deux jambes sur le dos', en: 'Supine double leg raise',
                aussi: ['Lying leg raise', 'Supine leg raise'],
                quand: 'Les deux ensemble.',
                video: ['3oIpxsn6FxQ', 'Perfect Lying Leg Raises Form to Strengthen Your Core & Avoid Back Pain', 'Mobility Doc']
            },
            {
                nom: 'Lever d\'une jambe sur le dos avec expiration', en: 'Supine single leg lift with exhale',
                aussi: ['Supine leg lift', 'Straight leg raise'],
                quand: 'Une seule, l\'autre reste au sol.',
                position: 'Couché sur le dos, un genou plié, l\'autre jambe allongée.',
                etapes: ['Inspirez en laissant les côtes s\'ouvrir.', 'Expirez, rentrez le bas du ventre et montez la jambe allongée.', 'Redescendez en inspirant.'],
                video: ['5wO7bRSlhXw', 'Supine Leg Lifts (Level 1)', 'Restore Physical Therapy, LLC']
            }
        ]
    }
];

/* ------------------------------------------------------------------ */
/* Recherche d'une fiche (fonctions pures)                             */
/* ------------------------------------------------------------------ */

/** Minuscules, sans accents, apostrophes unifiées. */
function idNormalize(texte) {
    return String(texte === null || texte === undefined ? '' : texte)
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[’`]/g, "'")
        .toLowerCase().replace(/\s+/g, ' ').trim();
}

/** Tous les noms sous lesquels une fiche se retrouve, normalisés. */
function idAllNames(fiche) {
    return fiche.options.reduce(
        (acc, o) => acc.concat(o.nom, o.en, o.aussi || []), fiche.noms.slice()
    ).map(idNormalize);
}

/**
 * Fiche d'un exercice : celle déjà choisie, sinon celle qui porte exactement
 * ce nom. Jamais de ressemblance approximative : mieux vaut demander que
 * décrire le mauvais mouvement.
 */
function findIdentite(ex) {
    if (!ex) return null;
    const choix = ex.identite;
    if (choix && choix.statut === 'autre') return null;
    if (choix && choix.cle) return IDENTITES.find(f => f.cle === choix.cle) || null;
    if (choix && choix.nom) return null; // nom saisi à la main
    const nom = idNormalize(ex.nom);
    if (!nom) return null;
    return IDENTITES.find(f => f.noms.some(n => idNormalize(n) === nom))
        || IDENTITES.find(f => idAllNames(f).includes(nom)) || null;
}

/**
 * Ce que l'on sait du nom d'un exercice.
 * statut : 'confirme' (tranché par l'utilisateur), 'reconnu' (sans ambiguïté),
 *          'a-confirmer' (deux mouvements possibles), 'inconnu'.
 */
function resolveIdentite(ex) {
    const fiche = findIdentite(ex);
    const choix = (ex && ex.identite) || {};
    if (!fiche) {
        return choix.nom && choix.statut !== 'autre'
            ? { statut: 'confirme', fiche: null, option: { nom: choix.nom, en: choix.en || '', aussi: [] } }
            : { statut: 'inconnu', fiche: null, option: null };
    }
    if (choix.cle) {
        const option = fiche.options.find(o => o.en === choix.en);
        if (option) return { statut: 'confirme', fiche, option };
    }
    const nom = idNormalize(ex.nom);
    const exacte = fiche.noms.some(n => idNormalize(n) === nom) ? null
        : fiche.options.find(o => [o.nom, o.en].concat(o.aussi || []).some(n => idNormalize(n) === nom));
    return {
        statut: fiche.question && !exacte ? 'a-confirmer' : 'reconnu',
        fiche, option: exacte || fiche.options[0]
    };
}

/** Le mouvement décortiqué : la variante choisie complète la fiche. */
function decortique(fiche, option) {
    if (!fiche) return null;
    const prendre = cle => (option && option[cle]) || fiche[cle];
    return {
        position: prendre('position'), etapes: prendre('etapes'),
        sentir: prendre('sentir'), eviter: prendre('eviter')
    };
}

/** Exercices dont le nom attend une réponse de l'utilisateur. */
function identitesAConfirmer(exercices) {
    return (Array.isArray(exercices) ? exercices : [])
        .filter(ex => resolveIdentite(ex).statut === 'a-confirmer');
}

/**
 * D'où vient un exercice : feuille (d'après les tags), programmes, voisins,
 * dosage et mots-clés vidéo d'origine. De quoi répondre sans chercher ailleurs.
 */
function identiteProvenance(ex, plans, exercices) {
    const tags = String(ex.tags || '').split(',').map(t => t.trim());
    const feuilles = tags.map(t => {
        if (t === 'Alta 2026') return 'Alta Physio, 5 février 2026';
        if (t === 'Alta') return 'Alta Physio, première feuille';
        const pdf = t.match(/^PDF (\d)$/);
        return pdf ? `clinique St-Luc, fiche ${pdf[1]}` : '';
    }).filter(Boolean);
    const dans = (plans || []).filter(p => (p.exercices_ids || []).map(String).includes(String(ex.id)));
    const ids = dans.length ? dans[0].exercices_ids.map(String) : [];
    const i = ids.indexOf(String(ex.id));
    const nom = id => { const e = (exercices || []).find(x => String(x.id) === id); return e ? e.nom : ''; };
    return {
        feuille: feuilles.join(' ; '),
        programmes: dans.map(p => p.nom),
        voisins: [ids[i - 1], ids[i + 1]].filter(Boolean).map(nom).filter(Boolean),
        motsVideo: String(ex.video || '').replace(/\+/g, ' ').trim()
    };
}

/** Vrai si la recherche touche le nom de la feuille, le vrai nom ou un alias. */
function exMatchesSearch(ex, query) {
    const q = idNormalize(query);
    if (!q) return true;
    const r = resolveIdentite(ex);
    const champs = [ex.nom, ex.description, ex.tags];
    if (r.option) champs.push(r.option.nom, r.option.en, (r.option.aussi || []).join(' | '));
    return champs.some(c => idNormalize(c).includes(q));
}

/**
 * Assistant « Retrouver un nom » : classe les mouvements connus d'après la
 * position, la zone et le geste. Un critère non renseigné ne compte pas ; un
 * mouvement qui n'en satisfait pas au moins deux (ou l'unique) est écarté.
 */
function rankIdentites(criteres, limite) {
    const c = criteres || {};
    const donnes = ['pos', 'zone', 'geste'].filter(k => c[k]).length;
    if (!donnes) return [];
    const minimum = donnes === 1 ? 1 : 2;
    const sortie = [];
    IDENTITES.forEach(fiche => {
        const score = (c.pos && fiche.pos.includes(c.pos) ? 1 : 0)
            + (c.zone && fiche.zones.includes(c.zone) ? 1 : 0)
            + (c.geste && fiche.gestes_cles.includes(c.geste) ? 1 : 0);
        if (score >= minimum) fiche.options.forEach((option, rang) => sortie.push({ fiche, option, score, rang }));
    });
    return sortie.sort((a, b) => b.score - a.score || a.rang - b.rang).slice(0, limite || 6);
}

const ID_EN = {
    pos: { assis: 'seated', debout: 'standing', dos: 'supine', ventre: 'prone', cote: 'side lying', quatre: 'quadruped', genou: 'kneeling', planche: 'plank' },
    zone: { cou: 'neck', epaules: 'scapular', thorax: 'thoracic spine', bas_dos: 'lower back pelvis', ventre: 'core', pelvien: 'pelvic floor', hanches: 'hip', jambes: 'leg', poitrine: 'chest' },
    geste: { cercle: 'circles figure 8', tourner: 'rotation', pencher: 'flexion extension tilt', lever: 'raise', tirer: 'pull retraction', pousser: 'push', tenir: 'hold', etirer: 'stretch' }
};

/** Mots anglais des physios pour décrire le mouvement : ce que les banques indexent. */
function identiteQuery(criteres) {
    const c = criteres || {};
    const mots = ['pos', 'zone', 'geste'].map(k => (ID_EN[k][c[k]] || '')).filter(Boolean);
    return mots.length ? mots.concat('exercise physical therapy').join(' ') : '';
}

function youtubeSearchUrl(requete) {
    return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(requete);
}

/* ------------------------------------------------------------------ */
/* Affichage                                                           */
/* ------------------------------------------------------------------ */

function identiteVideoHtml(option) {
    const recherche = youtubeSearchUrl(option.en || option.nom);
    const autres = `<a class="id-more" href="${escapeHtml(recherche)}" target="_blank" rel="noopener">Chercher « ${escapeHtml(option.en || option.nom)} » sur YouTube</a>`;
    if (!option.video) return autres;
    const [id, titre, chaine] = option.video;
    return `
        <a class="id-video" href="https://www.youtube.com/watch?v=${encodeURIComponent(id)}" target="_blank" rel="noopener">
            <img src="https://i.ytimg.com/vi/${encodeURIComponent(id)}/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">
            <span><b>Voir la démonstration</b><span class="id-video-src">${escapeHtml(titre)}, par ${escapeHtml(chaine)}</span></span>
        </a>${autres}`;
}

function identiteDetailHtml(fiche, option) {
    const d = decortique(fiche, option);
    if (!d) return '';
    return `
        <dl class="id-parts">
            <dt>Position</dt><dd>${escapeHtml(d.position)}</dd>
            <dt>Mouvement</dt><dd><ol>${d.etapes.map(e => `<li>${escapeHtml(e)}</li>`).join('')}</ol></dd>
            <dt>À sentir</dt><dd>${escapeHtml(d.sentir)}</dd>
            <dt>À éviter</dt><dd>${escapeHtml(d.eviter)}</dd>
        </dl>`;
}

/** Bloc « vrai nom » de la fiche d'un exercice. */
function identiteCardHtml(ex) {
    const r = resolveIdentite(ex);
    if (r.statut === 'inconnu') {
        return `
            <section class="id-card">
                <h3>Quel est son vrai nom ?</h3>
                <p>Ce nom ne figure dans aucune fiche. Décrivez le mouvement et on cherche ensemble.</p>
                <button type="button" class="btn-timer" data-id-action="chercher">Retrouver son nom</button>
            </section>`;
    }
    const o = r.option;
    const aConfirmer = r.statut === 'a-confirmer';
    return `
        <section class="id-card${aConfirmer ? ' id-card-ask' : ''}">
            <div class="id-status">${{ confirme: 'Nom confirmé par vous', reconnu: 'Nom courant', 'a-confirmer': 'Nom probable, à confirmer' }[r.statut]}</div>
            <h3>${escapeHtml(o.nom)}</h3>
            ${o.en ? `<div class="id-en" lang="en">${escapeHtml(o.en)}</div>` : ''}
            ${r.fiche ? `<p>${escapeHtml(r.fiche.pourquoi)}</p>` : ''}
            ${aConfirmer ? '<button type="button" class="btn-action" data-id-action="confirmer">Confirmer le mouvement</button>' : ''}
            ${identiteDetailHtml(r.fiche, o)}
            ${identiteVideoHtml(o)}
            ${(o.aussi || []).length ? `<p class="id-aka">Aussi appelé : ${o.aussi.map(escapeHtml).join(', ')}.</p>` : ''}
            <p class="id-aka">Si la feuille de votre physio dit autre chose, suivez votre feuille.</p>
            ${aConfirmer ? '' : '<button type="button" class="btn-timer" data-id-action="corriger">Ce n\'est pas ce mouvement</button>'}
        </section>`;
}

function renderIdentiteCard(ex) {
    const zone = document.getElementById('modal-ex-identite');
    if (!zone) return;
    zone.innerHTML = identiteCardHtml(ex);
    zone.querySelectorAll('[data-id-action]').forEach(btn => {
        btn.onclick = () => (btn.dataset.idAction === 'chercher'
            ? openIdentiteSearch(ex.id) : openIdentiteReview([ex.id]));
    });
    // La fiche a sa propre démonstration : pas de second bouton vidéo.
    const video = document.getElementById('modal-ex-video');
    if (video && resolveIdentite(ex).option) video.style.display = 'none';
}

/** Bandeau de l'onglet Exercices : combien de noms restent à trancher. */
function renderIdentiteBanner() {
    const zone = document.getElementById('identite-banner');
    if (!zone) return;
    const n = identitesAConfirmer(db.exercices).length;
    zone.innerHTML = n ? `
        <button type="button" class="id-banner" onclick="openIdentiteReview()">
            <span><b>${n} exercice${n > 1 ? 's' : ''} à préciser avec vous</b>
            <span>La feuille laisse un doute sur le mouvement. Une question par exercice.</span></span>
        </button>` : '';
}

function identiteProvenanceHtml(ex) {
    const p = identiteProvenance(ex, db.plans, db.exercices);
    const lignes = [
        ['Feuille', p.feuille || 'aucune indiquée'],
        ['Programmes', p.programmes.join(', ') || 'aucun'],
        ['À côté de', p.voisins.join(', ')],
        ['Mots-clés vidéo d\'origine', p.motsVideo]
    ].filter(l => l[1]);
    return `
        <div class="id-source">
            <h3>D'où vient cet exercice</h3>
            <p class="id-quote">${ex.description ? escapeHtml(ex.description) : 'Aucune consigne notée.'}</p>
            <div class="rx">${rxHtml(ex)}</div>
            <dl>${lignes.map(l => `<div><dt>${l[0]}</dt><dd>${escapeHtml(l[1])}</dd></div>`).join('')}</dl>
        </div>`;
}

/* ------------------------------------------------------------------ */
/* Revue : une question par exercice                                   */
/* ------------------------------------------------------------------ */

let identiteQueue = [];
let identiteIndex = 0;
let identiteCriteres = {};

function identiteExercice() {
    return db.exercices.find(e => String(e.id) === String(identiteQueue[identiteIndex])) || null;
}

function identiteShow() {
    triggerHaptic();
    document.getElementById('modal-ex').classList.remove('active');
    document.getElementById('modal-identite').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function openIdentiteReview(ids) {
    identiteQueue = ids || identitesAConfirmer(db.exercices).map(e => e.id);
    identiteIndex = 0;
    if (!identiteQueue.length) return;
    identiteShow();
    renderIdentiteReview();
}

function openIdentiteSearch(exId) {
    identiteQueue = [exId];
    identiteIndex = 0;
    identiteShow();
    startIdentiteSearch();
}

function closeIdentite(event) {
    const modal = document.getElementById('modal-identite');
    if (event && event.target !== modal && event.target.className !== 'close-btn') return;
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function nextIdentite() {
    identiteIndex++;
    if (identiteIndex < identiteQueue.length) renderIdentiteReview();
    else closeIdentite();
}

function renderIdentiteReview() {
    const ex = identiteExercice();
    if (!ex) { nextIdentite(); return; }
    // Un choix déjà fait ne doit pas masquer les autres mouvements possibles.
    const fiche = findIdentite(ex);
    if (!fiche) { startIdentiteSearch(); return; }
    const corps = document.getElementById('identite-body');
    const plusieurs = identiteQueue.length > 1;
    corps.innerHTML = `
        ${plusieurs ? `<div class="id-status">${identiteIndex + 1} sur ${identiteQueue.length}</div>` : ''}
        <h2 class="modal-title">${escapeHtml(ex.nom)}</h2>
        ${identiteProvenanceHtml(ex)}
        <h3>${escapeHtml(fiche.question || 'Quel est votre mouvement ?')}</h3>
        <div class="id-options"></div>
        <button type="button" class="btn-timer" id="identite-none">Aucun de ceux-là</button>
        ${plusieurs ? '<button type="button" class="btn-timer btn-quiet" id="identite-skip">Passer</button>' : ''}`;
    const liste = corps.querySelector('.id-options');
    fiche.options.forEach(option => liste.appendChild(identiteOptionCard(fiche, option)));
    corps.querySelector('#identite-none').onclick = () => {
        // Mémorisé : la fiche écartée ne doit plus s'afficher pour cet exercice.
        ex.identite = { statut: 'autre' };
        coachSaveDb();
        handleSearch();
        startIdentiteSearch();
    };
    if (plusieurs) corps.querySelector('#identite-skip').onclick = nextIdentite;
}

function identiteOptionCard(fiche, option) {
    const carte = document.createElement('div');
    carte.className = 'id-option';
    carte.innerHTML = `
        <div class="id-option-when">${escapeHtml(option.quand || decortique(fiche, option).position)}</div>
        <div class="id-option-name">${escapeHtml(option.nom)} <span lang="en">${escapeHtml(option.en)}</span></div>
        ${identiteVideoHtml(option)}
        <button type="button" class="btn-action">C'est celui-là</button>`;
    carte.querySelector('button').onclick = () => saveIdentite({ cle: fiche.cle, nom: option.nom, en: option.en, statut: 'confirme' });
    return carte;
}

/** Enregistre le choix sans toucher au nom ni aux consignes de l'exercice. */
function saveIdentite(identite) {
    const ex = identiteExercice();
    if (!ex) return;
    triggerHaptic();
    const avant = ex.identite;
    ex.identite = identite;
    if (!coachSaveDb()) {
        if (avant) ex.identite = avant; else delete ex.identite;
        return;
    }
    handleSearch();
    showSuccess(`« ${ex.nom} » : ${identite.nom}.`);
    nextIdentite();
}

/* ------------------------------------------------------------------ */
/* Assistant : retrouver le nom à partir du mouvement                  */
/* ------------------------------------------------------------------ */

function startIdentiteSearch() {
    identiteCriteres = {};
    renderIdentiteSearch();
}

function renderIdentiteSearch() {
    const ex = identiteExercice();
    if (!ex) return;
    const corps = document.getElementById('identite-body');
    const groupe = (cle, titre, choix) => `
        <fieldset class="id-choices"><legend>${titre}</legend>
            ${Object.keys(choix).map(v => `<button type="button" class="filter-tag${identiteCriteres[cle] === v ? ' active' : ''}"
                aria-pressed="${identiteCriteres[cle] === v}" data-critere="${cle}" data-valeur="${v}">${choix[v]}</button>`).join('')}
        </fieldset>`;
    const trouves = rankIdentites(identiteCriteres, 5);
    const requete = identiteQuery(identiteCriteres);
    corps.innerHTML = `
        <h2 class="modal-title">Retrouver son nom</h2>
        <p><b>${escapeHtml(ex.nom)}</b></p>
        ${identiteProvenanceHtml(ex)}
        ${groupe('pos', 'Dans quelle position ?', IDENTITE_POSITIONS)}
        ${groupe('zone', 'Qu\'est-ce qui travaille ?', IDENTITE_ZONES)}
        ${groupe('geste', 'Que faites-vous ?', IDENTITE_GESTES)}
        ${requete ? `<h3>${trouves.length ? 'Ça ressemble à' : 'Aucun mouvement connu ne correspond'}</h3>` : ''}
        <div class="id-options"></div>
        ${requete ? `<p><a class="id-more" href="${escapeHtml(youtubeSearchUrl(requete))}" target="_blank" rel="noopener">Chercher ce mouvement sur YouTube</a></p>` : ''}
        <label class="id-manual" for="identite-nom">Vous avez trouvé son nom ?</label>
        <div class="id-manual-row">
            <input type="text" id="identite-nom" class="search-bar" placeholder="Ex. : Thoracic figure-of-8">
            <button type="button" class="btn-timer" id="identite-save-nom">Garder ce nom</button>
        </div>`;
    const liste = corps.querySelector('.id-options');
    trouves.forEach(t => liste.appendChild(identiteOptionCard(t.fiche, t.option)));
    corps.querySelectorAll('[data-critere]').forEach(btn => {
        btn.onclick = () => {
            const { critere, valeur } = btn.dataset;
            identiteCriteres[critere] = identiteCriteres[critere] === valeur ? '' : valeur;
            const saisie = document.getElementById('identite-nom').value;
            renderIdentiteSearch();
            document.getElementById('identite-nom').value = saisie;
            corps.querySelector(`[data-critere="${critere}"][data-valeur="${valeur}"]`).focus({ preventScroll: true });
        };
    });
    corps.querySelector('#identite-save-nom').onclick = () => {
        const nom = document.getElementById('identite-nom').value.trim();
        if (nom) saveIdentite({ nom, en: '', statut: 'confirme' });
        else document.getElementById('identite-nom').focus();
    };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        IDENTITES, IDENTITE_POSITIONS, IDENTITE_ZONES, IDENTITE_GESTES, ID_EN,
        idNormalize, findIdentite, resolveIdentite, decortique, identitesAConfirmer, identiteProvenance,
        exMatchesSearch, rankIdentites, identiteQuery
    };
}
