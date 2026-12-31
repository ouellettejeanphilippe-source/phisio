/**
 * Le visuel de l'exercice pendant la séance : photos du mouvement qui défilent,
 * ou vidéo muette en boucle (la voix de la séance reste seule à parler).
 *
 * Sources, dans l'ordre : ce que porte l'exercice (image, vidéo du catalogue),
 * puis la démonstration de son vrai nom (js/identite.js), si ce nom est sûr.
 */

const VISUEL_KEY = 'fitness_visuel_pref'; // 'photos' (défaut) ou 'video'

/**
 * Photos que YouTube tire de chaque vidéo : 1, 2, 3 (au quart, à la moitié, aux
 * trois quarts) et 0 (la couverture). Triées à l'œil : sont écartés les écrans
 * titres et les moments où la personne parle. Sans entrée ici : 1, 2 et 3.
 */
const VISUEL_PHOTOS = {
    '3lLSJeqnBkg': [2, 0], 'aMQzT5na3YI': [1, 0], 'JFJtUtKQCuM': [0], '3oIpxsn6FxQ': [0, 2],
    'd-imeriuQbk': [1, 2], '5wO7bRSlhXw': [1, 2], 'DsuQQMzFU-4': [2, 3], 'RJ1p_u85KWw': [2, 3],
    's5qc8zy3hGs': [3], 'jLxtFNO0r50': [3, 2], 'w5jKfBtQ2zI': [1, 2], 'xNA8oCH67TE': [1, 3],
    'xq_i7wtWWTE': [1], 'ww-6lRXvI9Y': [2, 3], 'so2Nr_lyjUo': [2, 3], '3QZlgJ40LfU': [1]
};

function visuelUrlSure(url) {
    const u = String(url || '').trim();
    return /^https?:\/\//i.test(u) ? u : '';
}

/** Photos et vidéo d'un exercice : { photos: [url], video: {type, src} | null, credit, lien }. */
function visuelSources(ex, resoudre) {
    const vide = { photos: [], video: null, credit: '', lien: '' };
    if (!ex) return vide;
    const r = (resoudre || resolveIdentite)(ex);
    const sur = r.statut === 'reconnu' || r.statut === 'confirme';
    const demo = sur && r.option && r.option.video ? r.option.video : null;
    const image = String(ex.image || '').trim();
    const fichier = visuelUrlSure(ex.videoUrl);

    const photos = image ? [image] : (demo ? (VISUEL_PHOTOS[demo[0]] || [1, 2, 3])
        .map(n => `https://i.ytimg.com/vi/${demo[0]}/${n === 0 ? 'hqdefault' : `hq${n}`}.jpg`) : []);
    let video = null;
    if (fichier) {
        video = { type: 'fichier', src: fichier };
    } else if (demo) {
        video = {
            type: 'youtube',
            src: `https://www.youtube-nocookie.com/embed/${demo[0]}?autoplay=1&mute=1&loop=1&playlist=${demo[0]}&playsinline=1&rel=0`
        };
    }
    const creditDemo = demo && (!image || (video && video.type === 'youtube'));
    return {
        photos, video,
        credit: creditDemo ? demo[2] : '',
        lien: creditDemo ? `https://www.youtube.com/watch?v=${demo[0]}` : ''
    };
}

/* ------------------------------------------------------------------ */
/* Affichage                                                           */
/* ------------------------------------------------------------------ */

function visuelMode() {
    try { return localStorage.getItem(VISUEL_KEY) === 'video' ? 'video' : 'photos'; } catch (e) { return 'photos'; }
}

function visuelMediaHtml(ex, s, mode) {
    if (mode === 'video') {
        // Le referrer est exigé par le lecteur YouTube (erreur 153 sans lui).
        return s.video.type === 'youtube'
            ? `<iframe src="${escapeHtml(s.video.src)}" title="Démonstration : ${escapeHtml(ex.nom)}" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
            : `<video src="${escapeHtml(s.video.src)}" aria-label="Démonstration : ${escapeHtml(ex.nom)}" autoplay muted loop playsinline controls></video>`;
    }
    return s.photos.map((src, i) =>
        `<img src="${escapeHtml(src)}" alt="${i === 0 ? `Photo : ${escapeHtml(ex.nom)}` : ''}">`).join('');
}

/**
 * Dessine le visuel dans `zone`. Appelé à chaque étape de la séance : tant que
 * l'exercice et le choix n'ont pas changé, rien n'est redessiné, pour que la
 * vidéo ne reparte pas du début à chaque répétition.
 */
function visuelRender(zone, ex) {
    if (!zone) return;
    const s = visuelSources(ex);
    // Hors connexion, une vidéo ne donnerait qu'un écran d'erreur.
    const horsLigne = typeof navigator !== 'undefined' && navigator.onLine === false;
    const voulu = visuelMode();
    const mode = s.video && !(horsLigne && s.photos.length) && (voulu === 'video' || !s.photos.length) ? 'video' : 'photos';
    const cle = JSON.stringify([ex && ex.id, mode, s]);
    if (zone.dataset.cle === cle) return;
    zone.dataset.cle = cle;

    if (!s.photos.length && !s.video) {
        zone.innerHTML = '';
        zone.hidden = true;
        return;
    }
    const choix = s.photos.length && s.video
        ? `<div class="visuel-choix" role="group" aria-label="Type de visuel">
                <button type="button" data-mode="photos" aria-pressed="${mode === 'photos'}">Photos</button>
                <button type="button" data-mode="video" aria-pressed="${mode === 'video'}">Vidéo</button>
           </div>` : '';
    zone.hidden = false;
    zone.innerHTML = `
        <div class="visuel-media${ex.image && mode === 'photos' ? ' is-entier' : ''}">${visuelMediaHtml(ex, s, mode)}</div>
        <div class="visuel-pied">${choix}${s.credit ? `<a class="visuel-credit" href="${escapeHtml(s.lien)}" target="_blank" rel="noopener" aria-label="Ouvrir sur YouTube, ${escapeHtml(s.credit)}">YouTube : ${escapeHtml(s.credit)} ↗</a>` : ''}</div>`;

    const media = zone.querySelector('.visuel-media');
    media.dataset.n = media.querySelectorAll('img').length;
    media.querySelectorAll('img').forEach(img => {
        img.onerror = () => {
            img.remove();
            const reste = media.querySelectorAll('img').length;
            media.dataset.n = reste;
            // Aucune photo (hors connexion) : la consigne écrite suffit. La clé
            // est oubliée, pour réessayer à la série suivante.
            if (!reste) { zone.hidden = true; delete zone.dataset.cle; }
        };
    });
    zone.querySelectorAll('[data-mode]').forEach(btn => {
        btn.onclick = () => {
            try { localStorage.setItem(VISUEL_KEY, btn.dataset.mode); } catch (e) { /* choix non mémorisé */ }
            visuelRender(zone, ex);
        };
    });
}

/** Vide le visuel : une vidéo cachée continuerait de jouer et de télécharger. */
function visuelClear() {
    ['guided-visuel', 'workout-ex-img-container'].forEach(id => {
        const zone = document.getElementById(id);
        if (!zone) return;
        zone.innerHTML = '';
        zone.hidden = true;
        delete zone.dataset.cle;
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { visuelSources, VISUEL_PHOTOS };
}
