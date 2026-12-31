/**
 * Séance guidée de FitTrack Pro : l'application mène la séance à votre place.
 *
 * Plus besoin de valider chaque série, de lancer chaque minuteur ni de compter
 * ses répétitions : l'application annonce l'exercice, rythme et compte les
 * répétitions à voix haute, chronomètre les maintiens, alterne contraction et
 * relâchement, fait changer de côté, enchaîne le repos puis l'exercice suivant.
 * Le téléphone peut rester posé : la voix, les bips et les vibrations guident.
 *
 * Le fichier a deux parties :
 *  - des fonctions pures (déroulé d'une série, textes, durées), testées sous Node ;
 *  - le lecteur, qui s'appuie sur l'état global de js/app.js (`currentWorkout`)
 *    et sur js/coach.js (journalisation des séries, sauvegarde de la séance).
 *
 * Ce fichier est chargé après js/coach.js.
 */

/* ------------------------------------------------------------------ */
/* Réglages                                                            */
/* ------------------------------------------------------------------ */

/** Rythme par défaut d'une répétition, en secondes. */
const GUIDE_DEFAULT_TEMPO = 3;
const GUIDE_MIN_TEMPO = 1.5;
const GUIDE_MAX_TEMPO = 10;
/** Annonce d'un nouvel exercice, en secondes. */
const GUIDE_PREPARE_SECS = 5;
/** Mise en place avant une nouvelle série du même exercice. */
const GUIDE_READY_SECS = 3;
/**
 * Pause minimale avant un nouvel exercice, annonce comprise, en secondes.
 * Le repos réglé sur l'exercice reste respecté s'il est plus long.
 */
const GUIDE_PAUSE = {
    meme: 10,      // même position
    inconnue: 15,  // position inconnue
    position: 20,  // se relever, s'allonger, se retourner
    materiel: 10,  // en plus : aller chercher ballon, élastique ou haltères
    effort: 30     // deux efforts de suite sur la même zone, ou un effort puis de la respiration
};
/** Temps laissé pour changer de côté sur un exercice unilatéral. */
const GUIDE_SWITCH_SECS = 5;
/** Garde-fou : une série ne dépasse jamais ce nombre de répétitions guidées. */
const GUIDE_MAX_REPS = 200;

const GUIDE_KEYS = {
    guided: 'fitness_guided_pref',
    voice: 'fitness_voice_pref'
};

/* ------------------------------------------------------------------ */
/* Fonctions pures                                                     */
/* ------------------------------------------------------------------ */

function guideType(ex) {
    const t = ex && ex.type;
    return ['reps', 'secs', 'kegel', 'poids', 'distance'].includes(t) ? t : 'reps';
}

/** Rythme d'une répétition pour cet exercice (champ `tempo`, en secondes). */
function guideTempo(ex) {
    const t = parseFloat(ex && ex.tempo);
    if (!Number.isFinite(t)) return GUIDE_DEFAULT_TEMPO;
    return Math.min(GUIDE_MAX_TEMPO, Math.max(GUIDE_MIN_TEMPO, t));
}

function guideCount(value, fallback) {
    const n = Math.round(parseFloat(value));
    return Number.isFinite(n) && n > 0 ? n : fallback;
}

/** Côtés à travailler pour une série : un seul, ou gauche puis droit. */
function guideSides(ex) {
    return ex && ex.unilateral && guideType(ex) !== 'kegel' ? ['gauche', 'droit'] : [null];
}

/** Nombre maximal d'étapes dans le déroulé d'une répétition. */
const GUIDE_MAX_ETAPES = 8;
const GUIDE_MIN_ETAPE_SECS = 0.5;
const GUIDE_MAX_ETAPE_SECS = 120;

/** Types d'exercice dont une répétition peut se découper en étapes. */
const GUIDE_ETAPE_TYPES = ['reps', 'poids', 'kegel'];

/**
 * Étapes proposées dans l'éditeur, avec leur durée de départ. Le nom reste
 * modifiable : « Expirez, contractez » se compose à partir de « Expirez ».
 */
const ETAPE_PRESETS = [
    { nom: 'Expirez', secs: 4 },
    { nom: 'Inspirez', secs: 4 },
    { nom: 'Contractez', secs: 5 },
    { nom: 'Relâchez', secs: 5 },
    { nom: 'Tenez', secs: 5 },
    { nom: 'Montez', secs: 2 },
    { nom: 'Descendez', secs: 2 },
    { nom: 'Pause', secs: 2 }
];

/**
 * Déroulé d'une répétition défini sur l'exercice (champ `etapes`), nettoyé :
 * noms non vides, durées bornées, huit étapes au plus.
 * @returns {Array<{nom: string, secs: number}>} vide si rien n'est défini
 */
function guideEtapes(ex) {
    if (!ex || !Array.isArray(ex.etapes)) return [];
    return ex.etapes
        .map(e => ({ nom: String((e && e.nom) || '').trim().slice(0, 60), brut: parseFloat(e && e.secs) }))
        .filter(e => e.nom && e.brut > 0)
        .slice(0, GUIDE_MAX_ETAPES)
        .map(e => ({
            nom: e.nom,
            secs: Math.round(Math.min(GUIDE_MAX_ETAPE_SECS, Math.max(GUIDE_MIN_ETAPE_SECS, e.brut)) * 2) / 2
        }));
}

/** Vrai si l'exercice se déroule par étapes (et que son type le permet). */
function guideUsesEtapes(ex) {
    return GUIDE_ETAPE_TYPES.includes(guideType(ex)) && guideEtapes(ex).length > 0;
}

/** Durée d'une répétition découpée en étapes, en secondes. */
function etapesDuration(etapes) {
    return (etapes || []).reduce((acc, e) => acc + (parseFloat(e && e.secs) || 0), 0);
}

/**
 * Tonalité d'une étape, pour sa couleur à l'écran : l'effort (expirer,
 * contracter, tenir, monter) ou le retour au calme (inspirer, relâcher).
 */
function etapeTone(nom) {
    const n = String(nom || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    if (/inspir|relach|descend|repos|pause|detend/.test(n)) return 'calm';
    if (/expir|contract|ten|serr|mont|pouss|souffl/.test(n)) return 'effort';
    return 'neutral';
}

/**
 * Déroulé complet d'une série, étape par étape.
 * @param {Object} ex - exercice de la séance
 * @param {Object} [opts]
 * @param {number} [opts.prepareSecs=0] - annonce avant la série (0 = aucune)
 * @returns {Array<Object>} étapes `{kind, secs, ...}` ; `secs: null` = attend l'utilisateur
 */
function buildSetSteps(ex, opts = {}) {
    const type = guideType(ex);
    const steps = [];
    const prepareSecs = Math.max(0, parseFloat(opts.prepareSecs) || 0);
    if (prepareSecs > 0) steps.push({ kind: 'prepare', secs: prepareSecs });

    guideSides(ex).forEach((side, i) => {
        if (i > 0) steps.push({ kind: 'switch', secs: GUIDE_SWITCH_SECS, side });

        const etapes = GUIDE_ETAPE_TYPES.includes(type) ? guideEtapes(ex) : [];
        if (etapes.length) {
            // Chaque répétition suit le déroulé défini : « Expirez 5 s → Inspirez 5 s ».
            const total = Math.min(GUIDE_MAX_REPS, guideCount(ex.valeur, 10));
            for (let r = 1; r <= total; r++) {
                etapes.forEach((e, j) => {
                    steps.push({ kind: 'phase', secs: e.secs, label: e.nom, phase: j, phases: etapes.length, rep: r, total, side });
                });
            }
        } else if (type === 'secs') {
            steps.push({ kind: 'hold', secs: guideCount(ex.valeur, 30), side });
        } else if (type === 'kegel') {
            const total = Math.min(GUIDE_MAX_REPS, guideCount(ex.valeur, 10));
            const on = guideCount(ex.kegel_on, 5);
            const off = guideCount(ex.kegel_off, 5);
            for (let c = 1; c <= total; c++) {
                steps.push({ kind: 'contract', secs: on, cycle: c, total });
                steps.push({ kind: 'relax', secs: off, cycle: c, total });
            }
        } else if (type === 'distance') {
            // Impossible à chronométrer à la place de l'utilisateur.
            steps.push({ kind: 'manual', secs: null, side });
        } else {
            const total = Math.min(GUIDE_MAX_REPS, guideCount(ex.valeur, 10));
            const tempo = guideTempo(ex);
            for (let r = 1; r <= total; r++) {
                steps.push({ kind: 'rep', secs: tempo, rep: r, total, side });
            }
        }
    });

    return steps;
}

/** Durée d'une série, sans annonce (les étapes manuelles comptent pour 0). */
function setDuration(ex) {
    return buildSetSteps(ex).reduce((acc, s) => acc + (s.secs || 0), 0);
}

/* ---------- Pause entre deux exercices ---------- */

const GUIDE_MATERIEL = [
    ['ballon', /\bballon\b/, 'le ballon'],
    ['elastique', /\belastique/, "l'élastique"],
    ['halteres', /\bhaltere/, 'les haltères']
];

function guideSansAccents(...textes) {
    return textes.map(t => String(t || '')).join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/** Ce qu'on sait d'un exercice pour préparer la transition vers un autre. */
function guideContexte(ex) {
    const fiche = typeof findIdentite === 'function' ? findIdentite(ex) : null;
    const texte = guideSansAccents(ex.nom, ex.equipement, ex.description);
    let positions = fiche ? fiche.pos : [];
    // La fiche du Kegel vaut assis ou couché ; le nom de l'exercice tranche.
    if (positions.includes('dos') && /\bcouche/.test(guideSansAccents(ex.nom))) positions = ['dos'];
    return {
        positions,
        zones: fiche ? fiche.zones : [],
        materiel: GUIDE_MATERIEL.filter(m => m[1].test(texte)).map(m => m[0]),
        souffle: guideType(ex) === 'kegel' || /respiration|kegel/.test(guideSansAccents(ex.nom, ex.tags)),
        doux: guideType(ex) === 'kegel'
            || /etirement|mobilite|respiration|postur|cervical|sante pelvienne/.test(guideSansAccents(ex.tags))
    };
}

/**
 * Pause entre la dernière série de `avant` et la première de `apres` : le temps
 * de s'installer, de prendre le matériel et de récupérer si la zone retravaille.
 * @returns {{secs: number, change: boolean, position: string, prendre: string[]}}
 *          `secs` comprend l'annonce du nouvel exercice
 */
function guideTransition(avant, apres) {
    const a = guideContexte(avant);
    const b = guideContexte(apres);
    const connues = a.positions.length > 0 && b.positions.length > 0;
    const change = connues && !b.positions.some(p => a.positions.includes(p));
    const aPrendre = GUIDE_MATERIEL.filter(m => b.materiel.includes(m[0]) && !a.materiel.includes(m[0]));

    let secs = !connues ? GUIDE_PAUSE.inconnue : (change ? GUIDE_PAUSE.position : GUIDE_PAUSE.meme);
    if (aPrendre.length) secs += GUIDE_PAUSE.materiel;
    // Après une planche, on ne respire pas calmement tout de suite.
    const souffler = !a.doux && b.souffle;
    if (souffler || (!a.doux && !b.doux && b.zones.some(z => a.zones.includes(z)))) secs = Math.max(secs, GUIDE_PAUSE.effort);

    const nomPosition = change && b.positions.length === 1 && typeof IDENTITE_POSITIONS !== 'undefined'
        ? IDENTITE_POSITIONS[b.positions[0]] : '';
    return {
        secs: Math.max(secs, parseFloat(avant.repos) || 0),
        change,
        souffler,
        position: nomPosition || '',
        prendre: aPrendre.map(m => m[2])
    };
}

/** « À quatre pattes · prenez le ballon », ou '' s'il n'y a rien à préparer. */
function guideTransitionTexte(t) {
    const parts = [];
    if (t.position) parts.push(t.position);
    if (t.prendre.length) parts.push(`${parts.length ? 'prenez' : 'Prenez'} ${t.prendre.join(' et ')}`);
    if (t.souffler) parts.push(`${parts.length ? 'reprenez' : 'Reprenez'} votre souffle`);
    return parts.join(' · ');
}

/**
 * Estimation de la durée totale d'une séance guidée, en secondes, selon les
 * mêmes règles que le lecteur (annonces, repos, mises en place).
 */
function estimateWorkoutDuration(exercices) {
    if (!Array.isArray(exercices)) return 0;
    if (exercices.length === 0) return 0;
    let total = GUIDE_PREPARE_SECS;
    exercices.forEach((ex, i) => {
        const series = guideCount(ex.series, 1);
        const repos = Math.max(0, parseFloat(ex.repos) || 0);
        total += series * setDuration(ex);
        // Entre deux séries : le repos, ou une courte mise en place s'il est trop bref.
        total += (series - 1) * (repos >= GUIDE_READY_SECS ? repos : repos + GUIDE_READY_SECS);
        // Avant l'exercice suivant : la pause, dont l'annonce fait partie.
        if (i < exercices.length - 1) total += guideTransition(ex, exercices[i + 1]).secs;
    });
    return Math.round(total);
}

/** « ~14 min », ou « < 1 min ». */
function formatEstimate(secs) {
    if (!(secs > 0)) return '';
    const min = Math.round(secs / 60);
    return min < 1 ? '< 1 min' : `~${min} min`;
}

/** Objectif d'un exercice, dit ou affiché : « 3 séries de 10 répétitions ». */
function describeTarget(ex) {
    const type = guideType(ex);
    const series = guideCount(ex.series, 1);
    const val = ex.valeur;
    let what;
    if (type === 'secs') what = `${guideCount(val, 30)} secondes de maintien`;
    else if (type === 'kegel' && !guideUsesEtapes(ex)) what = `${guideCount(val, 10)} cycles`;
    else if (type === 'distance') what = `${val} kilomètres`;
    else what = `${guideCount(val, 10)} répétitions`;
    let txt = `${series} série${series > 1 ? 's' : ''} de ${what}`;
    if (type === 'poids' && parseFloat(ex.poids) > 0) txt += ` à ${ex.poids} kilos`;
    if (ex.unilateral && type !== 'kegel') txt += ', de chaque côté';
    return txt;
}

/**
 * Quantité réellement réalisée dans une série interrompue (répétitions,
 * secondes ou cycles), d'après les étapes déjà terminées.
 * @param {Array} steps - déroulé de la série
 * @param {number} index - étape en cours
 * @param {number} elapsedInStep - secondes écoulées dans l'étape en cours
 */
function doneInSet(steps, index, elapsedInStep = 0) {
    let reps = 0, secs = 0, cycles = 0, sides = 0;
    steps.forEach((s, i) => {
        if (s.kind === 'switch' && i < index) sides++;
        if (i < index) {
            if (s.kind === 'rep') reps++;
            if (s.kind === 'phase' && s.phase === s.phases - 1) reps++;
            if (s.kind === 'hold') secs += s.secs;
            if (s.kind === 'relax') cycles++;
        } else if (i === index && s.kind === 'hold') {
            secs += Math.floor(Math.max(0, elapsedInStep));
        }
    });
    // Sur un exercice unilatéral, on retient la moyenne par côté entamé.
    const cotes = sides + 1;
    if (reps) return Math.floor(reps / cotes);
    if (secs) return Math.floor(secs / cotes);
    return cycles;
}

/* ------------------------------------------------------------------ */
/* Préférences                                                         */
/* ------------------------------------------------------------------ */

function guideReadPref(key) {
    try {
        return localStorage.getItem(key) !== '0';
    } catch (e) {
        return true;
    }
}

function guideWritePref(key, on) {
    try {
        localStorage.setItem(key, on ? '1' : '0');
    } catch (e) {
        if (typeof showError === 'function') showError("Préférence non sauvegardée : stockage indisponible.");
    }
}

function guideEnabled() { return guideReadPref(GUIDE_KEYS.guided); }
function guideVoiceEnabled() { return guideReadPref(GUIDE_KEYS.voice); }

/* ------------------------------------------------------------------ */
/* Lecteur (navigateur uniquement)                                     */
/* ------------------------------------------------------------------ */

/** Facteur de vitesse : les tests de bout en bout l'abaissent pour aller vite. */
let guideTimeScale = 1;

const guide = {
    active: false,     // le lecteur pilote l'écran de séance
    steps: [],         // étapes de la phase en cours (série ou repos)
    index: 0,
    elapsed: 0,        // secondes écoulées dans l'étape en cours
    phase: 'set',      // 'set' | 'rest'
    paused: false,
    timer: null,
    last: 0,
    lastSecondCue: null,
    nextPrepare: null, // annonce à prévoir au prochain démarrage de série
    sessionOff: false, // guidage coupé pour cette séance uniquement
    wakeLock: null,
    menuWasPaused: false
};

function guideEl(id) { return document.getElementById(id); }

/** Appelée par renderWorkoutStep() : true si le lecteur prend la main. */
function guideTakeOver() {
    if (!guideEnabled() || guide.sessionOff) {
        guideShowViews(false);
        return false;
    }
    const prepare = guide.nextPrepare === null ? GUIDE_PREPARE_SECS : guide.nextPrepare;
    guide.nextPrepare = null;
    guideStartSet(prepare);
    return true;
}

function guideCurrentEx() {
    return currentWorkout && currentWorkout.exercices
        ? currentWorkout.exercices[currentWorkout.currentExIndex]
        : null;
}

function guideShowViews(on) {
    const show = (id, display) => { const el = guideEl(id); if (el) el.style.display = display; };
    show('guided-view', on ? 'flex' : 'none');
    show('guided-controls', on ? 'flex' : 'none');
    if (on) {
        show('workout-ex-view', 'none');
        show('workout-rest-view', 'none');
        show('workout-end-view', 'none');
    }
    // Le mode manuel retrouve ses boutons (passage en manuel en pleine séance)
    show('workout-controls', on ? 'none' : 'block');
}

function guideStartSet(prepareSecs) {
    const ex = guideCurrentEx();
    if (!ex) return;
    guide.active = true;
    guide.phase = 'set';
    guide.steps = buildSetSteps(ex, { prepareSecs });
    guideShowViews(true);
    guideAcquireWakeLock();
    coachSaveActive();
    guideEnterStep(0);
    guideStartClock();
}

function guideStartRest(secs, transition) {
    guide.phase = 'rest';
    guide.steps = [{ kind: 'rest', secs, transition }];
    guideEnterStep(0);
}

function guideStartClock() {
    guideStopClock();
    guide.paused = false;
    guide.last = Date.now();
    guide.timer = setInterval(guideTick, 100);
    guideRenderPause();
}

function guideStopClock() {
    if (guide.timer) clearInterval(guide.timer);
    guide.timer = null;
}

/** Arrête complètement le lecteur (fin de séance, sortie, passage en manuel). */
function guideStop() {
    guideStopClock();
    guide.active = false;
    guide.paused = false;
    guide.steps = [];
    guide.nextPrepare = null;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    guideReleaseWakeLock();
    visuelClear();
    const view = guideEl('guided-view');
    if (view) view.style.display = 'none';
    const ctrl = guideEl('guided-controls');
    if (ctrl) ctrl.style.display = 'none';
}

function guideTick() {
    const now = Date.now();
    const delta = (now - guide.last) / 1000 / guideTimeScale;
    guide.last = now;
    if (guide.paused || !guide.active) return;

    const step = guide.steps[guide.index];
    if (!step || step.secs === null) return; // étape manuelle : on attend l'utilisateur

    guide.elapsed += delta;
    const left = step.secs - guide.elapsed;

    // Décompte « 3, 2, 1 » à la fin des attentes et des maintiens
    const sec = Math.ceil(left);
    if (sec !== guide.lastSecondCue && sec > 0 && sec <= 3
        && ['prepare', 'rest', 'switch', 'hold'].includes(step.kind) && step.secs > 3) {
        guide.lastSecondCue = sec;
        playBeep(600, 0.08);
        // Le décompte ne coupe jamais une annonce (nom de l'exercice, consigne)
        if (step.kind !== 'hold') guideSay(String(sec), { ifIdle: true });
    }
    if (step.kind === 'hold' && step.secs >= 20 && sec === 10 && guide.lastSecondCue !== 10) {
        guide.lastSecondCue = 10;
        guideSay('Encore 10 secondes');
    }

    if (left <= 0) {
        guideNextStep();
    } else {
        guideRenderProgress(step, left);
    }
}

function guideNextStep() {
    if (guide.index + 1 < guide.steps.length) {
        guideEnterStep(guide.index + 1);
    } else if (guide.phase === 'set') {
        guideFinishSet(null);
    } else {
        guideFinishRest();
    }
}

/** Entrée dans une étape : annonce vocale, bip, vibration, affichage. */
function guideEnterStep(index) {
    guide.index = index;
    guide.elapsed = 0;
    guide.lastSecondCue = null;
    const step = guide.steps[index];
    const ex = guideCurrentEx();
    if (!step || !ex) return;

    switch (step.kind) {
        case 'prepare':
            guideSay(`${ex.nom}. ${describeTarget(ex)}.${ex.unilateral && guideType(ex) !== 'kegel' ? ' On commence à gauche.' : ''}`);
            break;
        case 'switch':
            playBeep(500, 0.2);
            guideVibrate([150, 80, 150]);
            guideSay('Changez de côté');
            break;
        case 'hold':
            playBeep(700, 0.25);
            guideVibrate(200);
            guideSay(step.side ? `Tenez, côté ${step.side}` : 'Tenez');
            break;
        case 'contract':
            playBeep(700, 0.15);
            guideVibrate(120);
            guideSay('Contractez');
            break;
        case 'relax':
            playBeep(420, 0.15);
            guideSay('Relâchez');
            break;
        case 'rep':
            if (guideVoiceEnabled() && 'speechSynthesis' in window) {
                guideSay(String(step.rep));
            } else {
                playBeep(500 + Math.min(step.rep, 20) * 15, 0.08, 'triangle');
            }
            if (step.rep === step.total) guideVibrate(80);
            break;
        case 'phase': {
            // Un bip plus aigu pour l'effort, plus grave pour le retour au calme
            const ton = etapeTone(step.label);
            playBeep(ton === 'effort' ? 700 : (ton === 'calm' ? 420 : 560), 0.12);
            if (step.phase === 0) guideVibrate(step.rep === step.total ? 120 : 60);
            // « 3. Expirez, contractez » au début de la répétition, puis l'étape seule
            guideSay(step.phase === 0 ? `${step.rep}. ${step.label}` : step.label);
            break;
        }
        case 'manual':
            playBeep(600, 0.2);
            guideSay("À vous. Touchez « J'ai terminé » une fois fini.");
            break;
        case 'rest': {
            playBeep(400, 0.15);
            guideVibrate([100, 60, 100]);
            const next = guideCurrentEx();
            const t = step.transition;
            const consigne = t ? guideTransitionTexte(t).replace(/ · /g, ', ') : '';
            const suite = t && next ? ` Ensuite : ${next.nom}.${consigne ? ` ${consigne}.` : ''}` : '';
            guideSay(`${t && t.change ? 'Changez de position' : 'Repos'}, ${Math.round(step.secs)} secondes.${suite}`);
            break;
        }
    }
    guideRender();
}

/**
 * Fin d'une série. `done` vaut null si la série est allée à son terme, sinon
 * la quantité réalisée avant que l'utilisateur ne l'écourte.
 */
function guideFinishSet(done) {
    const ex = guideCurrentEx();
    if (!ex) return;

    if (done === null || done > 0) {
        coachRecordSet(ex);
        if (done !== null && done < (parseFloat(ex.valeur) || 0)) {
            const perf = currentWorkout.perf && currentWorkout.perf[coachPerfKey(ex)];
            if (perf && perf.sets.length) perf.sets[perf.sets.length - 1].valeur = done;
            coachSaveActive();
        }
    }
    currentWorkout.currentSet++;

    const repos = Math.max(0, parseFloat(ex.repos) || 0);
    const derniereSerie = currentWorkout.currentSet >= guideCount(ex.series, 1);

    if (derniereSerie) {
        currentWorkout.currentExIndex++;
        currentWorkout.currentSet = 0;
        if (currentWorkout.currentExIndex >= currentWorkout.exercices.length) {
            guideFinishWorkout();
            return;
        }
    }
    coachSaveActive();

    // Un nouvel exercice est toujours annoncé ; l'annonce est prise sur la pause.
    const annonce = derniereSerie ? GUIDE_PREPARE_SECS : (repos >= GUIDE_READY_SECS ? 0 : GUIDE_READY_SECS);
    const transition = derniereSerie ? guideTransition(ex, guideCurrentEx()) : null;
    const pause = transition ? transition.secs - GUIDE_PREPARE_SECS : repos;
    if (pause > 0) {
        guide.nextPrepare = annonce;
        guideStartRest(pause, transition);
    } else {
        guideStartSet(annonce);
    }
}

function guideFinishRest() {
    const prepare = guide.nextPrepare === null ? GUIDE_READY_SECS : guide.nextPrepare;
    guide.nextPrepare = null;
    guideStartSet(prepare);
}

function guideFinishWorkout() {
    currentWorkout.currentExIndex = currentWorkout.exercices.length - 1;
    guideStop();
    playBeep(800, 0.5);
    guideVibrate([200, 100, 200, 100, 300]);
    guideSay('Séance terminée. Bravo !', { force: true });
    showWorkoutEnd();
}

/* ---------- Commandes ---------- */

/** Bouton principal : pause / reprise, ou « J'ai terminé » sur une étape manuelle. */
function guideMainAction() {
    triggerHaptic();
    const step = guide.steps[guide.index];
    if (step && step.secs === null && !guide.paused) {
        guideNextStep();
        return;
    }
    guideTogglePause();
}

function guideTogglePause(forceState) {
    guide.paused = typeof forceState === 'boolean' ? forceState : !guide.paused;
    guide.last = Date.now();
    if (guide.paused) {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
    } else {
        guideSay('On reprend');
    }
    guideRenderPause();
    guideRender();
}

/** Bouton « Passer » : saute l'attente, ou écourte la série en cours. */
function guideSkip() {
    triggerHaptic();
    const step = guide.steps[guide.index];
    if (!step) return;
    if (guide.paused) guideTogglePause(false);

    if (guide.phase === 'rest') {
        guideFinishRest();
    } else if (step.kind === 'prepare' || step.kind === 'switch') {
        guideNextStep();
    } else if (step.kind === 'manual') {
        guideFinishSet(null);
    } else {
        const done = doneInSet(guide.steps, guide.index, guide.elapsed);
        const ex = guideCurrentEx();
        const complet = done >= guideCount(ex && ex.valeur, 0) && guideType(ex) !== 'distance';
        guideFinishSet(complet ? null : done);
    }
}

/** Ajuste le rythme des répétitions, pour la séance et pour les suivantes. */
function guideAdjustTempo(delta) {
    triggerHaptic();
    const ex = guideCurrentEx();
    if (!ex) return;
    const tempo = Math.round(Math.min(GUIDE_MAX_TEMPO, Math.max(GUIDE_MIN_TEMPO, guideTempo(ex) + delta)) * 2) / 2;
    ex.tempo = tempo;
    guide.steps.forEach((s, i) => { if (s.kind === 'rep' && i > guide.index) s.secs = tempo; });

    // Mémorisé dans la bibliothèque : la prochaine séance garde ce rythme.
    const source = db && db.exercices ? db.exercices.find(e => String(e.id) === String(ex.id)) : null;
    if (source) {
        source.tempo = tempo;
        coachSaveDb();
    }
    coachSaveActive();
    guideRender();
}

function guideOpenMenu() {
    triggerHaptic();
    guide.menuWasPaused = guide.paused;
    guideTogglePause(true);
    const voice = guideEl('guide-menu-voice');
    if (voice) voice.textContent = guideVoiceEnabled() ? 'Couper la voix' : 'Activer la voix';
    guideEl('modal-guide-menu').classList.add('active');
}

function guideCloseMenu(event, keepPaused) {
    if (event && event.target !== guideEl('modal-guide-menu') && event.target.className !== 'close-btn') return;
    guideEl('modal-guide-menu').classList.remove('active');
    if (!keepPaused && !guide.menuWasPaused && guide.active) guideTogglePause(false);
}

/** Lance une action du menu après l'avoir refermé (les actions redessinent l'écran). */
function guideMenuAction(action) {
    guideCloseMenu(null, true);
    switch (action) {
        case 'skip-ex':
            skipCurrentExercice();
            break;
        case 'later':
            delayCurrentExercice();
            break;
        case 'queue':
            openWorkoutQueue();
            break;
        case 'edit':
            openEditCurrentEx();
            break;
        case 'voice':
            guideWritePref(GUIDE_KEYS.voice, !guideVoiceEnabled());
            updateGuidePrefsUI();
            break;
        case 'manual':
            guide.sessionOff = true;
            guideStop();
            currentWorkout.isResting = false;
            renderWorkoutStep();
            showSuccess("Mode manuel : validez vous-même chaque série.");
            return;
        case 'quit':
            quitWorkout();
            return;
    }
    // Les actions qui ne redessinent pas l'écran laissent la séance en pause.
    guideRender();
}

/* ---------- Sorties : voix, vibrations, écran ---------- */

let guideFrVoice;
function guidePickVoice() {
    if (guideFrVoice !== undefined || !window.speechSynthesis) return guideFrVoice;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    guideFrVoice = voices.find(v => /^fr[-_]CA/i.test(v.lang))
        || voices.find(v => /^fr/i.test(v.lang))
        || null;
    return guideFrVoice;
}

function guideSay(text, opts = {}) {
    if (!text || !guideVoiceEnabled() || !('speechSynthesis' in window)) return;
    if (guide.paused && !opts.force) return;
    try {
        if (opts.ifIdle && window.speechSynthesis.speaking) return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'fr-FR';
        const v = guidePickVoice();
        if (v) { u.voice = v; u.lang = v.lang; }
        u.rate = 1.05;
        window.speechSynthesis.speak(u);
    } catch (e) {
        // La synthèse vocale est un confort : son absence ne bloque jamais la séance.
    }
}

function guideVibrate(pattern) {
    if (navigator.vibrate) {
        try { navigator.vibrate(pattern); } catch (e) { /* non supporté */ }
    }
}

/** Empêche l'écran de se mettre en veille pendant la séance. */
async function guideAcquireWakeLock() {
    if (guide.wakeLock || !('wakeLock' in navigator)) return;
    try {
        guide.wakeLock = await navigator.wakeLock.request('screen');
        guide.wakeLock.addEventListener('release', () => { guide.wakeLock = null; });
    } catch (e) {
        guide.wakeLock = null;
    }
}

function guideReleaseWakeLock() {
    if (guide.wakeLock) {
        guide.wakeLock.release().catch(() => {});
        guide.wakeLock = null;
    }
}

/* ---------- Affichage ---------- */

const GUIDE_RING = 691; // 2πr, r = 110

const GUIDE_LABELS = {
    prepare: 'Préparez-vous',
    switch: 'Changez de côté',
    hold: 'Tenez',
    contract: 'Contractez',
    relax: 'Relâchez',
    rep: 'Répétition',
    manual: 'À vous',
    rest: 'Repos'
};

function guideRender() {
    const ex = guideCurrentEx();
    const step = guide.steps[guide.index];
    if (!ex || !step || !guide.active) return;

    const view = guideEl('guided-view');
    view.dataset.kind = step.kind;
    view.dataset.tone = step.kind === 'phase' ? etapeTone(step.label) : '';
    view.classList.toggle('is-paused', guide.paused);

    // Pendant le repos, on présente l'exercice qui vient.
    guideEl('guided-ex-name').textContent = ex.nom;

    const progress = guideEl('workout-progress');
    if (progress) progress.textContent = `${currentWorkout.currentExIndex + 1} / ${currentWorkout.exercices.length}`;

    const series = guideCount(ex.series, 1);
    const parts = [];
    if (guide.phase === 'rest' && currentWorkout.currentSet === 0) {
        parts.push(`À suivre : ${describeTarget(ex)}`);
        const consigne = step.transition ? guideTransitionTexte(step.transition) : '';
        if (consigne) parts.unshift(consigne);
    } else if (guide.phase === 'rest') {
        parts.push(`Avant la série ${currentWorkout.currentSet + 1}/${series}`);
    } else {
        parts.push(`Série ${currentWorkout.currentSet + 1}/${series}`);
        if (step.side) parts.push(`côté ${step.side}`);
        if (guideType(ex) === 'poids' && parseFloat(ex.poids) > 0) parts.push(`${ex.poids} kg`);
    }
    guideEl('guided-sub').textContent = parts.join(' · ');

    let phase = step.kind === 'phase' ? step.label : (GUIDE_LABELS[step.kind] || '');
    if (step.transition && step.transition.change) phase = 'Changez de position';
    if (step.kind === 'hold' && step.side) phase = `Tenez · côté ${step.side}`;
    guideEl('guided-phase').textContent = guide.paused ? 'En pause' : phase;

    // Rythme : seulement pour les répétitions
    const tempoBox = guideEl('guided-tempo');
    const hasReps = guide.phase === 'set' && guide.steps.some(s => s.kind === 'rep');
    tempoBox.style.display = hasReps ? 'flex' : 'none';
    if (hasReps) guideEl('guided-tempo-value').textContent = `${String(guideTempo(ex)).replace('.', ',')} s / rép.`;

    visuelRender(guideEl('guided-visuel'), ex);
    guideEl('guided-desc').textContent = ex.description || '';

    // « Ensuite »
    const nextEl = guideEl('guided-next');
    const suivant = currentWorkout.exercices[currentWorkout.currentExIndex + 1];
    nextEl.textContent = suivant ? `Ensuite : ${suivant.nom}` : 'Dernier exercice';

    guideRenderProgress(step, step.secs === null ? null : step.secs - guide.elapsed);
    guideRenderPause();
}

function guideRenderProgress(step, left) {
    const big = guideEl('guided-big');
    const unit = guideEl('guided-big-unit');
    const ring = guideEl('guided-ring-progress');
    if (!big || !ring) return;

    let fraction = 0;
    if (step.kind === 'rep') {
        big.textContent = step.rep;
        unit.textContent = `sur ${step.total}`;
        // L'anneau suit la série ; il avance en continu pendant la répétition.
        const inRep = step.secs ? Math.min(1, guide.elapsed / step.secs) : 0;
        fraction = (step.rep - 1 + inRep) / step.total;
    } else if (step.kind === 'phase') {
        // Le compte à rebours de l'étape ; l'anneau suit l'étape en cours.
        big.textContent = Math.max(1, Math.ceil(left));
        unit.textContent = `rép. ${step.rep} sur ${step.total}`;
        fraction = step.secs ? Math.min(1, guide.elapsed / step.secs) : 0;
    } else if (step.kind === 'contract' || step.kind === 'relax') {
        big.textContent = Math.max(1, Math.ceil(left));
        unit.textContent = `cycle ${step.cycle}/${step.total}`;
        fraction = step.secs ? Math.min(1, guide.elapsed / step.secs) : 0;
    } else if (step.secs === null) {
        big.textContent = '✓';
        unit.textContent = "quand c'est fait";
        fraction = 0;
    } else {
        big.textContent = Math.max(0, Math.ceil(left));
        unit.textContent = 'secondes';
        fraction = step.secs ? Math.min(1, guide.elapsed / step.secs) : 0;
    }
    ring.style.strokeDashoffset = String(GUIDE_RING * (1 - fraction));
}

function guideRenderPause() {
    const btn = guideEl('guided-btn-main');
    if (!btn) return;
    const step = guide.steps[guide.index];
    if (step && step.secs === null && !guide.paused) {
        btn.textContent = "✓ J'ai terminé";
    } else {
        btn.textContent = guide.paused ? 'Reprendre' : 'Pause';
    }
    const skip = guideEl('guided-btn-skip');
    if (skip) {
        const enAttente = guide.phase === 'rest' || (step && (step.kind === 'prepare' || step.kind === 'switch'));
        skip.textContent = enAttente ? 'Passer' : 'Finir la série';
    }
}

/* ---------- Éditeur du déroulé d'une répétition ---------- */

/**
 * Petit éditeur réutilisable : la fiche d'un exercice et la fenêtre
 * « Modifier » (avant ou pendant la séance) l'affichent dans un conteneur.
 * État : { etapes, onChange } par identifiant de conteneur.
 */
const etapesEditors = {};

/** Modèles en un geste : la respiration, et la respiration du plancher pelvien. */
const ETAPE_COMBOS = [
    { label: 'Expirez → Inspirez', etapes: [{ nom: 'Expirez', secs: 4 }, { nom: 'Inspirez', secs: 4 }] },
    { label: 'Contracter en expirant', etapes: [{ nom: 'Expirez, contractez', secs: 5 }, { nom: 'Inspirez, relâchez', secs: 5 }] },
    { label: 'Monter, tenir, descendre', etapes: [{ nom: 'Montez', secs: 2 }, { nom: 'Tenez', secs: 3 }, { nom: 'Descendez', secs: 2 }] }
];

function etapesEditorMount(id, etapes, onChange) {
    etapesEditors[id] = {
        etapes: (Array.isArray(etapes) ? etapes : []).map(e => ({ nom: e.nom || '', secs: parseFloat(e.secs) || 4 })),
        onChange: typeof onChange === 'function' ? onChange : null
    };
    etapesEditorRender(id);
}

/** Étapes saisies, nettoyées (même règles que la séance guidée). */
function etapesEditorRead(id) {
    const ed = etapesEditors[id];
    return ed ? guideEtapes({ etapes: ed.etapes }) : [];
}

function etapesEditorChanged(id) {
    const ed = etapesEditors[id];
    const box = guideEl(id);
    if (!ed || !box) return;
    const sum = box.querySelector('.etapes-sum');
    const duree = etapesDuration(etapesEditorRead(id));
    if (sum) {
        sum.textContent = duree > 0
            ? `${String(duree).replace('.', ',')} s par répétition`
            : '';
    }
    if (ed.onChange) ed.onChange(etapesEditorRead(id));
}

function etapesEditorRender(id) {
    const ed = etapesEditors[id];
    const box = guideEl(id);
    if (!ed || !box) return;
    const esc = (v) => (typeof escapeHtml === 'function' ? escapeHtml(v) : String(v));

    const lignes = ed.etapes.map((e, i) => `
        <li class="etape-row">
            <span class="num">${i + 1}</span>
            <input type="text" class="field etape-nom" value="${esc(e.nom)}" maxlength="60"
                aria-label="Étape ${i + 1} : consigne" placeholder="Ex. : Expirez, contractez"
                oninput="etapesEditorSet('${id}', ${i}, 'nom', this.value)">
            <span class="etape-secs">
                <button type="button" class="plan-ex-btn" aria-label="Étape ${i + 1} : une demi-seconde de moins" onclick="etapesEditorStep('${id}', ${i}, -0.5)">−</button>
                <input type="number" class="field" value="${esc(e.secs)}" min="0.5" max="120" step="0.5" inputmode="decimal"
                    aria-label="Étape ${i + 1} : durée en secondes" oninput="etapesEditorSet('${id}', ${i}, 'secs', this.value)">
                <span class="etape-unit">s</span>
                <button type="button" class="plan-ex-btn" aria-label="Étape ${i + 1} : une demi-seconde de plus" onclick="etapesEditorStep('${id}', ${i}, 0.5)">+</button>
            </span>
            <span class="etape-tools">
                ${i > 0 ? `<button type="button" class="plan-ex-btn" aria-label="Monter l'étape ${i + 1}" onclick="etapesEditorMove('${id}', ${i}, -1)">↑</button>` : ''}
                <button type="button" class="plan-ex-btn is-remove" aria-label="Retirer l'étape ${i + 1}" onclick="etapesEditorRemove('${id}', ${i})">×</button>
            </span>
        </li>`).join('');

    const plein = ed.etapes.length >= GUIDE_MAX_ETAPES;
    const presets = ETAPE_PRESETS.map((p, i) =>
        `<button type="button" class="filter-tag" ${plein ? 'disabled' : ''} onclick="etapesEditorAdd('${id}', ${i})">+ ${esc(p.nom)}</button>`).join('');
    const combos = ed.etapes.length ? '' : ETAPE_COMBOS.map((c, i) =>
        `<button type="button" class="filter-tag etape-combo" onclick="etapesEditorCombo('${id}', ${i})">${esc(c.label)}</button>`).join('');

    box.innerHTML = `
        ${ed.etapes.length
            ? `<ol class="etapes-list">${lignes}</ol>`
            : '<p class="etapes-empty">Aucune étape : la voix compte simplement les répétitions, au rythme choisi.</p>'}
        ${combos ? `<div class="etapes-presets"><span class="etapes-presets-label">Modèles</span>${combos}</div>` : ''}
        <div class="etapes-presets"><span class="etapes-presets-label">Ajouter</span>${presets}</div>
        <div class="etapes-sum"></div>`;
    etapesEditorChanged(id);
}

function etapesEditorSet(id, i, champ, valeur) {
    const ed = etapesEditors[id];
    if (!ed || !ed.etapes[i]) return;
    ed.etapes[i][champ] = champ === 'secs' ? (parseFloat(valeur) || 0) : valeur;
    etapesEditorChanged(id);
}

function etapesEditorStep(id, i, delta) {
    const ed = etapesEditors[id];
    if (!ed || !ed.etapes[i]) return;
    const v = (parseFloat(ed.etapes[i].secs) || 0) + delta;
    ed.etapes[i].secs = Math.min(GUIDE_MAX_ETAPE_SECS, Math.max(GUIDE_MIN_ETAPE_SECS, Math.round(v * 2) / 2));
    etapesEditorRender(id);
}

function etapesEditorAdd(id, presetIndex) {
    const ed = etapesEditors[id];
    const p = ETAPE_PRESETS[presetIndex];
    if (!ed || !p || ed.etapes.length >= GUIDE_MAX_ETAPES) return;
    ed.etapes.push({ nom: p.nom, secs: p.secs });
    etapesEditorRender(id);
}

function etapesEditorCombo(id, comboIndex) {
    const ed = etapesEditors[id];
    const c = ETAPE_COMBOS[comboIndex];
    if (!ed || !c) return;
    ed.etapes = c.etapes.map(e => Object.assign({}, e));
    etapesEditorRender(id);
}

function etapesEditorRemove(id, i) {
    const ed = etapesEditors[id];
    if (!ed) return;
    ed.etapes.splice(i, 1);
    etapesEditorRender(id);
}

function etapesEditorMove(id, i, delta) {
    const ed = etapesEditors[id];
    const j = i + delta;
    if (!ed || j < 0 || j >= ed.etapes.length) return;
    [ed.etapes[i], ed.etapes[j]] = [ed.etapes[j], ed.etapes[i]];
    etapesEditorRender(id);
}

/* ---------- Préférences (écran Paramètres) ---------- */

function toggleGuidedPref() {
    guideWritePref(GUIDE_KEYS.guided, guideEl('toggle-guided').checked);
    updateGuidePrefsUI();
}

function toggleVoicePref() {
    guideWritePref(GUIDE_KEYS.voice, guideEl('toggle-voice').checked);
    updateGuidePrefsUI();
    if (guideVoiceEnabled()) guideSay('Guidage vocal activé', { force: true });
}

function updateGuidePrefsUI() {
    [['toggle-guided', 'guided-slider', 'guided-knob', guideEnabled()],
     ['toggle-voice', 'voice-slider', 'voice-knob', guideVoiceEnabled()]].forEach(([cb, sl, kn, on]) => {
        const checkbox = guideEl(cb), slider = guideEl(sl), knob = guideEl(kn);
        if (!checkbox || !slider || !knob) return;
        checkbox.checked = on;
        slider.style.backgroundColor = on ? 'var(--accent-color)' : 'var(--surface-hover)';
        slider.style.borderColor = on ? 'var(--accent-color)' : 'var(--border-color)';
        knob.style.backgroundColor = on ? 'var(--on-accent)' : 'var(--text-secondary)';
        knob.style.transform = on ? 'translateX(20px)' : 'translateX(0)';
    });
}

/* ---------- Initialisation ---------- */

function initGuide() {
    updateGuidePrefsUI();
    if (window.speechSynthesis) {
        guidePickVoice();
        window.speechSynthesis.onvoiceschanged = () => { guideFrVoice = undefined; guidePickVoice(); };
    }
    // Téléphone verrouillé, appel, autre application : on met en pause
    // plutôt que de laisser la séance défiler sans vous.
    document.addEventListener('visibilitychange', () => {
        if (!guide.active) return;
        if (document.hidden) {
            if (!guide.paused) guideTogglePause(true);
        } else {
            guideAcquireWakeLock();
        }
    });
}

if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initGuide);
    } else {
        initGuide();
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ETAPE_PRESETS,
        GUIDE_MAX_ETAPES,
        guideEtapes,
        guideUsesEtapes,
        etapesDuration,
        etapeTone,
        GUIDE_DEFAULT_TEMPO,
        GUIDE_PREPARE_SECS,
        GUIDE_SWITCH_SECS,
        guideTempo,
        guideSides,
        buildSetSteps,
        setDuration,
        GUIDE_PAUSE,
        guideTransition,
        guideTransitionTexte,
        estimateWorkoutDuration,
        formatEstimate,
        describeTarget,
        doneInSet
    };
}
