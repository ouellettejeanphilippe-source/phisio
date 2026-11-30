/**
 * Synchronisation entre appareils par GitHub.
 *
 * Le carnet (programmes, exercices, séances, journal) est rangé dans un fichier
 * JSON d'un dépôt GitHub **privé** qui appartient à l'utilisateur. Chaque
 * appareil relié au même dépôt lit ce fichier, le rapproche de ses propres
 * données, puis y écrit le résultat. Chaque écriture est un commit : le dépôt
 * garde donc tout l'historique du carnet.
 *
 * Le jeton d'accès reste sur l'appareil : il n'entre ni dans les sauvegardes
 * ni dans le fichier synchronisé.
 *
 * Les fonctions de décision sont pures et testées sous Node
 * (voir js/github-sync.test.js).
 */

const GH_KEYS = {
    repo: 'fitness_github_repo',
    token: 'fitness_github_token',
    state: 'fitness_github_state'
};

const GH_API = 'https://api.github.com';
/** Fichier du dépôt qui contient le carnet. */
const GH_FILE = 'carnet-physio.json';
/** Vérification périodique des modifications locales à envoyer. */
const GH_CHECK_INTERVAL_MS = 60 * 1000;
/** Au retour dans l'application, on relit le dépôt s'il n'a pas été consulté depuis ce délai. */
const GH_STALE_MS = 5 * 60 * 1000;

/* ------------------------------------------------------------------ */
/* Fonctions pures                                                     */
/* ------------------------------------------------------------------ */

/** Fonctions de fusion de js/store.js (globales dans le navigateur, importées sous Node). */
function ghStore() {
    if (typeof mergeDb === 'function') {
        return { mergeDb: mergeDb, mergeLogs: mergeLogs, mergeSessions: mergeSessions };
    }
    return require('./store.js');
}

/**
 * Lit « proprietaire/depot » ou une adresse github.com.
 * @returns {{owner: string, repo: string}|null}
 */
function ghParseRepo(saisie) {
    let texte = String(saisie || '').trim();
    texte = texte.replace(/^(https?:\/\/)?(www\.)?github\.com\//i, '').replace(/^git@github\.com:/i, '');
    texte = texte.replace(/\.git$/i, '').replace(/\/+$/, '');
    const m = /^([A-Za-z0-9](?:[A-Za-z0-9-]{0,38}))\/([A-Za-z0-9._-]{1,100})$/.exec(texte);
    if (!m || m[2] === '.' || m[2] === '..') return null;
    return { owner: m[1], repo: m[2] };
}

/** Empreinte d'un texte (cyrb53), pour repérer un changement sans garder de copie. */
function ghHash(texte) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < texte.length; i++) {
        const c = texte.charCodeAt(i);
        h1 = Math.imul(h1 ^ c, 2654435761);
        h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36) + '-' + texte.length.toString(36);
}

/**
 * Ramène une sauvegarde à ce qui est synchronisé : pas de réglages (ils restent
 * propres à chaque appareil) ni de champs calculés (`tagsArray`).
 */
function ghNormalize(payload) {
    const p = payload || {};
    const data = p.data || {};
    return {
        format: 'fittrack-backup',
        version: 1,
        exportedAt: p.exportedAt || null,
        data: {
            exercices: (Array.isArray(data.exercices) ? data.exercices : []).map(ex => {
                if (!ex || typeof ex !== 'object' || !('tagsArray' in ex)) return ex;
                const copie = Object.assign({}, ex);
                delete copie.tagsArray;
                return copie;
            }),
            plans: Array.isArray(data.plans) ? data.plans : []
        },
        sessions: Array.isArray(p.sessions) ? p.sessions : [],
        history: (p.history && typeof p.history === 'object' && !Array.isArray(p.history)) ? p.history : {},
        logs: (p.logs && typeof p.logs === 'object' && !Array.isArray(p.logs)) ? p.logs : {},
        settings: {}
    };
}

/** Empreinte du contenu d'une sauvegarde normalisée (la date d'export n'en fait pas partie). */
function ghFingerprint(payload) {
    return ghHash(JSON.stringify([payload.data, payload.sessions, payload.logs, payload.history]));
}

/**
 * Lit le fichier du dépôt.
 * @returns {{ok: true, payload: Object}|{ok: false}}
 */
function ghParseRemote(texte) {
    let brut;
    try {
        brut = JSON.parse(texte);
    } catch (e) {
        return { ok: false };
    }
    if (!brut || typeof brut !== 'object' || Array.isArray(brut)) return { ok: false };
    if (brut.format !== 'fittrack-backup' || !brut.data || typeof brut.data !== 'object') return { ok: false };
    return { ok: true, payload: ghNormalize(brut) };
}

function ghLibraryEmpty(payload) {
    return payload.data.exercices.length === 0 && payload.data.plans.length === 0;
}

/** Réunit deux compteurs par programme en gardant le plus grand. */
function ghMergeHistory(a, b) {
    const result = Object.assign({}, a || {});
    Object.keys(b || {}).forEach(cle => {
        const x = Number(result[cle]), y = Number(b[cle]);
        result[cle] = (Number.isFinite(x) && Number.isFinite(y)) ? Math.max(x, y) : b[cle];
    });
    return result;
}

/**
 * Décide quoi faire des données de l'appareil et de celles du dépôt.
 *
 *  - `init`  : le dépôt est vide, on y envoie l'appareil ;
 *  - `same`  : rien à faire ;
 *  - `push`  : seul l'appareil a changé depuis la dernière synchronisation ;
 *  - `pull`  : seul le dépôt a changé (les suppressions faites ailleurs arrivent ici) ;
 *  - `merge` : les deux ont changé, ou c'est la première rencontre : on réunit tout.
 *    À la première rencontre (ou si l'appareil est vide), le dépôt l'emporte sur
 *    une fiche présente des deux côtés ; ensuite c'est l'appareil.
 *
 * @param {Object} o
 * @param {Object} o.local       sauvegarde normalisée de l'appareil
 * @param {Object|null} o.remote sauvegarde normalisée du dépôt, null si absente
 * @param {string|null} o.remoteSha  version du fichier du dépôt
 * @param {string|null} o.lastSha    version vue à la dernière synchronisation
 * @param {string|null} o.lastPrint  empreinte de l'appareil à la dernière synchronisation
 * @returns {{mode: string, payload: Object, applyLocal: boolean, push: boolean}}
 */
function ghPlanSync(o) {
    const local = o.local;
    const remote = o.remote;
    if (!remote) return { mode: 'init', payload: local, applyLocal: false, push: true };

    const localPrint = ghFingerprint(local);
    const remotePrint = ghFingerprint(remote);
    if (localPrint === remotePrint) return { mode: 'same', payload: local, applyLocal: false, push: false };

    const first = !o.lastSha || !o.lastPrint;
    // Un appareil vide ne doit jamais vider le dépôt : on le traite comme un nouveau venu.
    const localEmpty = ghLibraryEmpty(local) && !ghLibraryEmpty(remote);
    const localChanged = first || localPrint !== o.lastPrint;
    const remoteChanged = first || o.remoteSha !== o.lastSha;

    if (!first && !localEmpty && !remoteChanged) {
        return { mode: 'push', payload: local, applyLocal: false, push: true };
    }
    if (!first && !localChanged) {
        return { mode: 'pull', payload: remote, applyLocal: true, push: false };
    }

    const s = ghStore();
    const depotPrioritaire = first || localEmpty;
    const payload = {
        format: 'fittrack-backup',
        version: 1,
        exportedAt: local.exportedAt || null,
        data: depotPrioritaire ? s.mergeDb(local.data, remote.data) : s.mergeDb(remote.data, local.data),
        sessions: s.mergeSessions(remote.sessions, local.sessions),
        history: ghMergeHistory(remote.history, local.history),
        logs: s.mergeLogs(remote.logs, local.logs),
        settings: {}
    };
    const print = ghFingerprint(payload);
    return {
        mode: 'merge',
        payload: payload,
        applyLocal: print !== localPrint,
        push: print !== remotePrint
    };
}

/** Texte UTF-8 → base64 (l'API GitHub attend le contenu du fichier en base64). */
function ghEncodeBase64(texte) {
    const octets = new TextEncoder().encode(texte);
    let binaire = '';
    for (let i = 0; i < octets.length; i += 0x8000) {
        binaire += String.fromCharCode.apply(null, octets.subarray(i, i + 0x8000));
    }
    return btoa(binaire);
}

function ghDecodeBase64(b64) {
    const binaire = atob(String(b64 || '').replace(/\s/g, ''));
    const octets = new Uint8Array(binaire.length);
    for (let i = 0; i < binaire.length; i++) octets[i] = binaire.charCodeAt(i);
    return new TextDecoder().decode(octets);
}

/* ------------------------------------------------------------------ */
/* Configuration                                                       */
/* ------------------------------------------------------------------ */

function ghConfig() {
    try {
        const repo = ghParseRepo(localStorage.getItem(GH_KEYS.repo));
        const token = localStorage.getItem(GH_KEYS.token) || '';
        if (!repo || !token) return null;
        return { owner: repo.owner, repo: repo.repo, token: token };
    } catch (e) {
        return null;
    }
}

function ghReadState() {
    return readJSON(GH_KEYS.state, {}) || {};
}

function ghWriteState(etat) {
    writeJSON(GH_KEYS.state, etat);
}

/** Sauvegarde normalisée de ce qui est sur l'appareil. */
function ghLocalPayload() {
    return ghNormalize(buildBackup());
}

/* ------------------------------------------------------------------ */
/* API GitHub                                                          */
/* ------------------------------------------------------------------ */

/** Erreur dont le message peut être montré tel quel à l'utilisateur. */
function ghError(message, code) {
    const e = new Error(message);
    e.ghCode = code || 'erreur';
    return e;
}

async function ghFetch(cfg, chemin, options) {
    const opts = options || {};
    let reponse;
    try {
        reponse = await fetch(GH_API + chemin, {
            method: opts.method || 'GET',
            // Sans cela, le navigateur peut resservir une lecture vieille d'une minute.
            cache: 'no-store',
            headers: Object.assign({
                'Accept': opts.accept || 'application/vnd.github+json',
                'Authorization': 'Bearer ' + cfg.token,
                'X-GitHub-Api-Version': '2022-11-28'
            }, opts.body ? { 'Content-Type': 'application/json' } : {}),
            body: opts.body ? JSON.stringify(opts.body) : undefined
        });
    } catch (e) {
        throw ghError('GitHub est injoignable. Vérifiez votre connexion.', 'reseau');
    }
    if (reponse.status === 401) {
        throw ghError('GitHub refuse le jeton : il est invalide ou expiré.', 'jeton');
    }
    if (reponse.status === 403 || reponse.status === 429) {
        throw ghError("GitHub refuse l'accès : le jeton n'a pas la permission « Contents : Read and write » sur ce dépôt, ou trop de demandes ont été faites.", 'acces');
    }
    return reponse;
}

function ghRepoPath(cfg) {
    return `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`;
}

/** Vérifie que le dépôt existe, qu'il est accessible et qu'il est privé. */
async function ghCheckRepo(cfg) {
    const reponse = await ghFetch(cfg, ghRepoPath(cfg));
    if (reponse.status === 404) {
        throw ghError("Dépôt introuvable. Vérifiez son nom et que le jeton y a bien accès.", 'depot');
    }
    if (!reponse.ok) throw ghError(`GitHub a répondu une erreur (${reponse.status}).`, 'erreur');
    const infos = await reponse.json();
    if (infos.private !== true) {
        throw ghError("Ce dépôt est public : votre carnet serait visible de tous. Choisissez un dépôt privé.", 'public');
    }
}

/**
 * Lit le fichier du carnet.
 * @returns {Promise<{sha: string, text: string}|null>} null s'il n'existe pas encore
 */
async function ghReadFile(cfg) {
    const chemin = `${ghRepoPath(cfg)}/contents/${GH_FILE}`;
    const reponse = await ghFetch(cfg, chemin);
    if (reponse.status === 404) return null;
    if (!reponse.ok) throw ghError(`Lecture du dépôt impossible (${reponse.status}).`, 'erreur');
    const fichier = await reponse.json();
    if (!fichier || typeof fichier.sha !== 'string') throw ghError('Réponse inattendue de GitHub.', 'erreur');

    if (fichier.encoding === 'base64' && fichier.content) {
        return { sha: fichier.sha, text: ghDecodeBase64(fichier.content) };
    }
    // Au-delà de 1 Mo, le contenu n'est fourni que sous sa forme brute.
    const brut = await ghFetch(cfg, chemin, { accept: 'application/vnd.github.raw+json' });
    if (!brut.ok) throw ghError(`Lecture du dépôt impossible (${brut.status}).`, 'erreur');
    return { sha: fichier.sha, text: await brut.text() };
}

/**
 * Écrit le fichier du carnet. `sha` est la version lue : si le dépôt a changé
 * entre-temps, GitHub refuse et l'on recommence la synchronisation.
 * @returns {Promise<{sha: string}|{conflict: true}>}
 */
async function ghWriteFile(cfg, texte, sha) {
    const corps = {
        message: `Synchronisation du carnet (${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC)`,
        content: ghEncodeBase64(texte)
    };
    if (sha) corps.sha = sha;
    const reponse = await ghFetch(cfg, `${ghRepoPath(cfg)}/contents/${GH_FILE}`, { method: 'PUT', body: corps });
    if (reponse.status === 409 || reponse.status === 422) return { conflict: true };
    if (reponse.status === 404) {
        throw ghError("Écriture refusée : le jeton n'a pas la permission « Contents : Read and write » sur ce dépôt.", 'acces');
    }
    if (!reponse.ok) throw ghError(`Écriture dans le dépôt impossible (${reponse.status}).`, 'erreur');
    const resultat = await reponse.json();
    const nouveau = resultat && resultat.content && resultat.content.sha;
    if (typeof nouveau !== 'string') throw ghError('Réponse inattendue de GitHub.', 'erreur');
    return { sha: nouveau };
}

/* ------------------------------------------------------------------ */
/* Synchronisation                                                     */
/* ------------------------------------------------------------------ */

let ghBusy = false;

function ghWorkoutActive() {
    const ecran = document.getElementById('workout-screen');
    return !!ecran && ecran.style.display !== 'none' && ecran.style.display !== ''
        && !!currentWorkout && Array.isArray(currentWorkout.exercices) && currentWorkout.exercices.length > 0;
}

/** Remplace les données de l'appareil par le résultat de la synchronisation et redessine. */
function ghApplyLocal(payload) {
    takeSnapshot('avant synchronisation GitHub');
    const res = applyBackup(payload, 'replace');
    if (!res.ok) {
        throw ghError(res.error === 'quota'
            ? "Mémoire de l'appareil saturée : les données du dépôt n'ont pas pu être enregistrées."
            : "Les données du dépôt n'ont pas pu être enregistrées sur cet appareil.", 'stockage');
    }
    db = JSON.parse(JSON.stringify(res.data));
    coachRefreshLibrary();
    updateStorageInfo();
    coachCheckResumable();
    if (typeof currentTab !== 'undefined' && currentTab === 'today' && typeof renderToday === 'function') renderToday();
}

/**
 * Un aller-retour complet avec le dépôt.
 * @returns {Promise<string>} le mode appliqué (voir ghPlanSync), ou 'skipped'
 */
async function ghSyncOnce(cfg) {
    for (let essai = 0; essai < 3; essai++) {
        const local = ghLocalPayload();
        const localPrint = ghFingerprint(local);
        const fichier = await ghReadFile(cfg);

        let remote = null;
        if (fichier) {
            const lu = ghParseRemote(fichier.text);
            if (!lu.ok) {
                throw ghError(`Le fichier ${GH_FILE} du dépôt n'est pas un carnet valide. Il n'a pas été modifié.`, 'fichier');
            }
            remote = lu.payload;
        }

        const etat = ghReadState();
        const plan = ghPlanSync({
            local: local,
            remote: remote,
            remoteSha: fichier ? fichier.sha : null,
            lastSha: etat.sha || null,
            lastPrint: etat.print || null
        });

        // L'utilisateur a pu modifier quelque chose, ou lancer une séance, pendant la lecture.
        if (ghFingerprint(ghLocalPayload()) !== localPrint) continue;
        if (plan.applyLocal && ghWorkoutActive()) return 'skipped';

        let sha = fichier ? fichier.sha : null;
        if (plan.push) {
            const aEcrire = Object.assign({}, plan.payload, { exportedAt: new Date().toISOString() });
            const ecrit = await ghWriteFile(cfg, JSON.stringify(aEcrire, null, 1), sha);
            if (ecrit.conflict) continue; // un autre appareil vient d'écrire : on relit
            sha = ecrit.sha;
        }
        if (plan.applyLocal) {
            if (ghFingerprint(ghLocalPayload()) !== localPrint) {
                // Modifié pendant l'écriture : la prochaine passe réunira les deux.
                ghWriteState({ sha: sha, print: localPrint, at: Date.now() });
                continue;
            }
            ghApplyLocal(plan.payload);
        }

        ghWriteState({ sha: sha, print: ghFingerprint(plan.payload), at: Date.now() });
        return plan.mode;
    }
    throw ghError('Synchronisation interrompue : les données changent trop vite. Réessayez dans un instant.', 'occupe');
}

/**
 * Lance une synchronisation si l'appareil est relié à un dépôt.
 * @param {{manual?: boolean}} [options] `manual` : l'utilisateur l'a demandée, on lui répond
 */
async function ghSync(options) {
    const manuel = !!(options && options.manual);
    const cfg = ghConfig();
    if (!cfg || ghBusy) return null;
    if (!manuel && typeof navigator !== 'undefined' && navigator.onLine === false) return null;

    ghBusy = true;
    ghRenderStatus('Synchronisation…');
    try {
        const mode = await ghSyncOnce(cfg);
        const etat = ghReadState();
        delete etat.error;
        ghWriteState(etat);
        if (manuel) {
            showSuccess(mode === 'skipped'
                ? 'Des nouveautés attendent dans le dépôt : elles arriveront à la fin de la séance.'
                : ({
                    init: 'Carnet envoyé dans le dépôt.',
                    same: 'Tout est déjà à jour.',
                    push: 'Vos modifications sont envoyées.',
                    pull: 'Carnet mis à jour depuis le dépôt.',
                    merge: 'Carnet réuni avec celui du dépôt.'
                })[mode]);
        }
        return mode;
    } catch (e) {
        const message = e && e.ghCode ? e.message : 'Synchronisation GitHub impossible.';
        if (!(e && e.ghCode)) console.error(e);
        const etat = ghReadState();
        // Une coupure de réseau n'est pas une panne : on réessaiera sans alarmer.
        if (e && e.ghCode === 'reseau' && !manuel) delete etat.error; else etat.error = message;
        ghWriteState(etat);
        if (manuel) showError(message);
        return null;
    } finally {
        ghBusy = false;
        ghRenderStatus();
    }
}

/** Y a-t-il sur l'appareil quelque chose que le dépôt n'a pas encore ? */
function ghDirty() {
    const etat = ghReadState();
    return !etat.print || ghFingerprint(ghLocalPayload()) !== etat.print;
}

/* ------------------------------------------------------------------ */
/* Réglages                                                            */
/* ------------------------------------------------------------------ */

function ghRenderStatus(enCours) {
    const carte = document.getElementById('gh-card');
    if (!carte) return;
    const cfg = ghConfig();
    document.getElementById('gh-setup').style.display = cfg ? 'none' : 'block';
    document.getElementById('gh-connected').style.display = cfg ? 'block' : 'none';
    const statut = document.getElementById('gh-status');
    if (!cfg) {
        statut.textContent = '';
        return;
    }
    document.getElementById('gh-repo-name').textContent = `${cfg.owner}/${cfg.repo}`;
    const etat = ghReadState();
    if (enCours) {
        statut.textContent = enCours;
    } else if (etat.error) {
        statut.textContent = etat.error;
    } else if (etat.at) {
        statut.textContent = `Dernière synchronisation : ${new Date(etat.at).toLocaleString('fr-FR')}`;
    } else {
        statut.textContent = 'Pas encore synchronisé.';
    }
    statut.classList.toggle('is-error', !enCours && !!etat.error);
}

async function ghConnect() {
    triggerHaptic();
    const repo = ghParseRepo(document.getElementById('gh-repo').value);
    const token = document.getElementById('gh-token').value.trim();
    if (!repo) {
        showError('Indiquez le dépôt sous la forme « votre-nom/nom-du-depot ».');
        return;
    }
    if (!token) {
        showError("Collez le jeton d'accès créé sur GitHub.");
        return;
    }

    const bouton = document.getElementById('btn-gh-connect');
    bouton.disabled = true;
    bouton.textContent = 'Connexion…';
    try {
        await ghCheckRepo({ owner: repo.owner, repo: repo.repo, token: token });
        localStorage.setItem(GH_KEYS.repo, `${repo.owner}/${repo.repo}`);
        localStorage.setItem(GH_KEYS.token, token);
        localStorage.removeItem(GH_KEYS.state);
        document.getElementById('gh-token').value = '';
        hideError();
    } catch (e) {
        showError(e && e.ghCode ? e.message : 'Connexion à GitHub impossible.');
        return;
    } finally {
        bouton.disabled = false;
        bouton.textContent = 'Connecter';
    }
    ghRenderStatus();
    await ghSync({ manual: true });
}

function ghSyncNow() {
    triggerHaptic();
    if (ghBusy) return;
    ghSync({ manual: true });
}

function ghDisconnect() {
    triggerHaptic();
    if (!confirm("Déconnecter cet appareil de GitHub ?\n\nVos données restent sur l'appareil et dans le dépôt ; elles ne seront simplement plus synchronisées.")) return;
    try {
        localStorage.removeItem(GH_KEYS.token);
        localStorage.removeItem(GH_KEYS.state);
    } catch (e) { /* stockage indisponible : rien à retirer */ }
    ghRenderStatus();
    showSuccess('Appareil déconnecté de GitHub.');
}

function initGithubSync() {
    try {
        const repo = localStorage.getItem(GH_KEYS.repo);
        if (repo) document.getElementById('gh-repo').value = repo;
    } catch (e) { /* stockage indisponible */ }
    ghRenderStatus();

    ghSync();

    setInterval(() => {
        if (document.visibilityState !== 'visible' || !ghConfig() || ghBusy || ghWorkoutActive()) return;
        if (ghDirty()) ghSync();
    }, GH_CHECK_INTERVAL_MS);

    document.addEventListener('visibilitychange', () => {
        if (!ghConfig() || ghWorkoutActive()) return;
        if (document.visibilityState === 'hidden') {
            if (ghDirty()) ghSync();
        } else if (Date.now() - (ghReadState().at || 0) > GH_STALE_MS) {
            ghSync();
        }
    });
    window.addEventListener('online', () => ghSync());
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        GH_KEYS,
        GH_FILE,
        ghParseRepo,
        ghHash,
        ghNormalize,
        ghFingerprint,
        ghParseRemote,
        ghMergeHistory,
        ghPlanSync,
        ghEncodeBase64,
        ghDecodeBase64
    };
}
