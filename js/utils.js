/**
 * Modèles SVG pour les exercices
 */
const EX_TEMPLATES = [
    {
        keywords: ["pompe", "push", "gainage", "planche"],
        template: (strokeColor) => `
            <circle cx="300" cy="200" r="25" fill="none" stroke="${strokeColor}" stroke-width="12"/>
            <!-- Corps -->
            <line x1="275" y1="200" x2="150" y2="250" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round"/>
            <!-- Bras -->
            <line x1="250" y1="210" x2="250" y2="300" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round"/>
            <!-- Jambes -->
            <line x1="150" y1="250" x2="50" y2="290" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round"/>
            <!-- Sol -->
            <line x1="30" y1="300" x2="370" y2="300" stroke="#a2a6ab" stroke-width="4" stroke-linecap="round"/>
        `
    },
    {
        keywords: ["traction", "pull", "muscle up"],
        template: (strokeColor) => `
            <!-- Barre -->
            <line x1="100" y1="100" x2="300" y2="100" stroke="#a2a6ab" stroke-width="16" stroke-linecap="round"/>
            <!-- Tête -->
            <circle cx="200" cy="150" r="25" fill="none" stroke="${strokeColor}" stroke-width="12"/>
            <!-- Bras (pliés) -->
            <polyline points="150,100 150,180 200,180" fill="none" stroke="${strokeColor}" stroke-width="12" stroke-linejoin="round"/>
            <polyline points="250,100 250,180 200,180" fill="none" stroke="${strokeColor}" stroke-width="12" stroke-linejoin="round"/>
            <!-- Corps -->
            <line x1="200" y1="180" x2="200" y2="260" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round"/>
            <!-- Jambes -->
            <line x1="200" y1="260" x2="180" y2="340" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round"/>
            <line x1="200" y1="260" x2="220" y2="340" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round"/>
        `
    },
    {
        keywords: ["squat", "fente", "chaise", "leg"],
        template: (strokeColor) => `
            <circle cx="200" cy="120" r="25" fill="none" stroke="${strokeColor}" stroke-width="12"/>
            <!-- Corps penché -->
            <line x1="200" y1="145" x2="180" y2="220" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round"/>
            <!-- Cuisse parallèle -->
            <line x1="180" y1="220" x2="250" y2="220" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round"/>
            <!-- Mollet vertical -->
            <line x1="250" y1="220" x2="250" y2="300" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round"/>
            <!-- Pied -->
            <line x1="250" y1="300" x2="280" y2="300" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round"/>
            <!-- Bras tendus avant -->
            <line x1="195" y1="160" x2="280" y2="160" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round"/>
        `
    },
    {
        keywords: ["abdo", "crunch", "sit"],
        template: (strokeColor) => `
            <circle cx="300" cy="230" r="25" fill="none" stroke="${strokeColor}" stroke-width="12"/>
            <!-- Corps relevé -->
            <line x1="280" y1="250" x2="180" y2="280" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round"/>
            <!-- Jambes pliées -->
            <polyline points="180,280 130,200 80,280" fill="none" stroke="${strokeColor}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
            <!-- Bras derrière la tête -->
            <polyline points="190,270 240,200 300,230" fill="none" stroke="${strokeColor}" stroke-width="8" stroke-linejoin="round" stroke-dasharray="10,5"/>
            <!-- Sol -->
            <line x1="50" y1="290" x2="350" y2="290" stroke="#a2a6ab" stroke-width="4" stroke-linecap="round"/>
        `
    },
    {
        keywords: ["course", "run", "sprint", "jog"],
        template: (strokeColor) => `
            <circle cx="220" cy="120" r="25" fill="none" stroke="${strokeColor}" stroke-width="12"/>
            <!-- Corps légèrement penché -->
            <line x1="220" y1="145" x2="200" y2="220" stroke="${strokeColor}" stroke-width="12" stroke-linecap="round"/>
            <!-- Jambe avant (pliée) -->
            <polyline points="200,220 250,220 250,280" fill="none" stroke="${strokeColor}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
            <!-- Jambe arrière (tendue) -->
            <polyline points="200,220 150,260 100,280" fill="none" stroke="${strokeColor}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
            <!-- Bras avant (plié) -->
            <polyline points="215,160 160,180 140,140" fill="none" stroke="${strokeColor}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
            <!-- Bras arrière (plié) -->
            <polyline points="215,160 260,160 280,120" fill="none" stroke="${strokeColor}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
        `
    }
];

function getDefaultSvgContent(strokeColor) {
    return `
        <rect x="185" y="100" width="30" height="200" fill="#a2a6ab" rx="5"/>
        <rect x="130" y="120" width="140" height="40" fill="${strokeColor}" rx="8"/>
        <rect x="100" y="140" width="200" height="20" fill="${strokeColor}" rx="5"/>
        <rect x="130" y="240" width="140" height="40" fill="${strokeColor}" rx="8"/>
        <rect x="100" y="240" width="200" height="20" fill="${strokeColor}" rx="5"/>
    `;
}

/**
 * Utilitaire: Échapper une chaîne avant insertion dans du HTML.
 * Les noms, tags et notes sont saisis par l'utilisateur ou importés depuis
 * une API externe : ils ne doivent jamais être interprétés comme du balisage.
 * @param {*} value - La valeur à échapper
 * @returns {string} - La chaîne échappée
 */
function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/**
 * Utilitaire: Obtenir l'image d'un exercice (Fallback visuel hors-ligne)
 * @param {Object} ex - L'objet exercice
 * @returns {string} - URL de l'image (data URI ou lien direct)
 */
function getExImage(ex) {
    if (ex.image && ex.image.trim() !== "") {
        return ex.image;
    }

    const name = (ex.nom || "").toLowerCase();
    const bgColor = "#ebe6db";
    const strokeColor = "#2a4a7f"; // encre (--accent)

    // Recherche d'un modèle correspondant
    const matchedTemplate = EX_TEMPLATES.find(t =>
        t.keywords.some(keyword => name.includes(keyword))
    );

    const svgContent = matchedTemplate
        ? matchedTemplate.template(strokeColor)
        : getDefaultSvgContent(strokeColor);

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
            <rect width="400" height="400" fill="${bgColor}"/>
            ${svgContent}
        </svg>
    `.trim().replace(/\s+/g, ' ');

    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Vrai si l'exercice a sa propre image. Sans elle, on n'affiche rien plutôt
 * qu'un pictogramme générique qui ne montre pas le bon mouvement.
 */
function hasOwnImage(ex) {
    return !!(ex && typeof ex.image === 'string' && ex.image.trim() !== '');
}

/** « 45 s », « 1 min », « 1 min 30 ». */
function formatShortDuration(secs) {
    const n = Math.max(0, Math.round(Number(secs) || 0));
    if (n < 60) return `${n} s`;
    const min = Math.floor(n / 60);
    const reste = n % 60;
    return reste ? `${min} min ${String(reste).padStart(2, '0')}` : `${min} min`;
}

/**
 * La prescription d'un exercice, découpée comme sur la feuille du physio :
 * le volume, le repos, la fréquence.
 * @returns {Array<{kind: 'dose'|'rest'|'daily'|'weekly', text: string}>}
 */
function rxParts(ex) {
    if (!ex) return [];
    const series = Math.max(1, parseInt(ex.series, 10) || 1);
    const valeur = Number(ex.valeur) || 0;
    const prefixe = series > 1 ? `${series} × ` : '';
    const cote = ex.unilateral ? ' par côté' : '';
    // Déroulé d'une répétition (champ `etapes`, voir js/guide.js)
    const etapes = ['reps', 'poids', 'kegel', undefined].includes(ex.type) && Array.isArray(ex.etapes)
        ? ex.etapes.filter(e => e && String(e.nom || '').trim() && parseFloat(e.secs) > 0)
        : [];
    let dose;
    switch (etapes.length && ex.type === 'kegel' ? 'reps' : ex.type) {
        case 'secs':
            dose = `${prefixe}${formatShortDuration(valeur)}${cote}`;
            break;
        case 'kegel':
            dose = `${prefixe}${valeur} contraction${valeur > 1 ? 's' : ''}`;
            break;
        case 'distance':
            dose = `${prefixe}${valeur} km`;
            break;
        case 'poids': {
            const charge = Number(ex.poids) > 0 ? ` à ${ex.poids} kg` : '';
            dose = `${prefixe}${valeur} rép.${charge}${cote}`;
            break;
        }
        default:
            dose = `${prefixe}${valeur} rép.${cote}`;
    }

    const parts = [{ kind: 'dose', text: dose }];
    if (etapes.length) {
        const fmt = n => String(Math.round(parseFloat(n) * 2) / 2).replace('.', ',');
        const texte = etapes.length <= 3
            ? etapes.map(e => `${String(e.nom).trim().toLowerCase()} ${fmt(e.secs)} s`).join(' → ')
            : `${etapes.length} étapes, ${fmt(etapes.reduce((a, e) => a + parseFloat(e.secs), 0))} s par rép.`;
        parts.push({ kind: 'flow', text: texte });
    }
    const repos = Number(ex.repos) || 0;
    if (repos > 0 && series > 1) parts.push({ kind: 'rest', text: `repos ${formatShortDuration(repos)}` });

    const parJour = parseInt(ex.par_jour, 10) || 0;
    const parSemaine = parseInt(ex.frequence, 10) || 0;
    if (parJour > 0) parts.push({ kind: 'daily', text: `${parJour}×/jour` });
    else if (parSemaine > 0) parts.push({ kind: 'weekly', text: `${parSemaine}×/sem.` });
    return parts;
}

/** La même prescription, prête à afficher (classe CSS .rx). */
function rxHtml(ex) {
    const parts = rxParts(ex);
    const ligne = parts.filter(p => p.kind !== 'flow').map(p => {
        const texte = escapeHtml(p.text);
        if (p.kind === 'dose') return `<b>${texte}</b>`;
        if (p.kind === 'daily') return `<span class="rx-daily">${texte}</span>`;
        return `<span>${texte}</span>`;
    }).join('<span class="rx-sep">·</span>');
    // Le déroulé d'une répétition va sur sa propre ligne
    const flow = parts.filter(p => p.kind === 'flow')
        .map(p => `<span class="rx-flow">${escapeHtml(p.text)}</span>`).join('');
    return ligne + flow;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getExImage, escapeHtml, hasOwnImage, formatShortDuration, rxParts, rxHtml };
}
