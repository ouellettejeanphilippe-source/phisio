/**
 * Bilan pour le physio : ce qui a été fait, la douleur, les notes, sur une
 * période. Les calculs et le texte sont purs et testés sous Node ; le texte se
 * copie ou se partage tel quel dans un message.
 */

const BILAN_PERIODES = [14, 30, 90];
let bilanJours = 30;

function bilanMoyenne(valeurs) {
    return valeurs.length ? Math.round(valeurs.reduce((a, b) => a + b, 0) / valeurs.length * 10) / 10 : null;
}

function bilanNombre(n) { return String(n).replace('.', ','); }

/**
 * @param {Array} sessions séances enregistrées
 * @param {Array} exercices bibliothèque (pour le vrai nom)
 * @param {number} jours longueur de la période, aujourd'hui compris
 */
function buildBilan(sessions, exercices, jours, maintenant) {
    const fin = maintenant ? new Date(maintenant) : new Date();
    const debut = new Date(fin.getFullYear(), fin.getMonth(), fin.getDate() - (jours - 1));
    const retenues = (Array.isArray(sessions) ? sessions : [])
        .filter(s => { const d = new Date(s && s.date); return d >= debut && d <= fin; })
        .sort((a, b) => new Date(a.date) - new Date(b.date));

    const parId = new Map((exercices || []).map(e => [String(e.id), e]));
    const compte = new Map();
    retenues.forEach(s => (s.exercices || []).forEach(e => {
        const id = String(e.exId);
        const c = compte.get(id) || { id, nom: e.nom, fois: 0 };
        c.fois++;
        c.derniere = e; // séances triées : la dernière l'emporte
        compte.set(id, c);
    }));
    const faits = Array.from(compte.values()).map(c => {
        const ex = parId.get(c.id);
        const r = ex ? resolveIdentite(ex) : { statut: 'inconnu', option: null };
        // Un nom encore incertain n'a rien à faire dans un document pour le physio.
        const sur = r.statut === 'confirme' || r.statut === 'reconnu';
        return { nom: c.nom, vraiNom: sur ? r.option.nom : '', fois: c.fois, perf: formatPerf(c.derniere) };
    }).sort((a, b) => b.fois - a.fois || a.nom.localeCompare(b.nom, 'fr'));

    // null = non renseigné ; 0 = aucune douleur. Les deux ne se confondent pas.
    const note = v => v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v));
    const douleur = retenues.filter(s => note(s.douleur))
        .map(s => ({ date: s.date, valeur: Number(s.douleur), nom: s.nom }));
    return {
        debut, fin, jours,
        seances: retenues.length,
        joursActifs: new Set(retenues.map(s => dayKey(s.date))).size,
        minutes: Math.round(retenues.reduce((a, s) => a + (Number(s.dureeSec) || 0), 0) / 60),
        interrompues: retenues.filter(s => s.termine === false).length,
        effort: bilanMoyenne(retenues.filter(s => note(s.effort)).map(s => Number(s.effort))),
        douleur,
        douleurMoyenne: bilanMoyenne(douleur.map(d => d.valeur)),
        douleurMax: douleur.length ? Math.max(...douleur.map(d => d.valeur)) : null,
        notes: retenues.filter(s => String(s.note || '').trim()).map(s => ({ date: s.date, texte: String(s.note).trim() })),
        exercices: faits
    };
}

function bilanDate(d) {
    return new Date(d).toLocaleDateString('fr-CA', { day: 'numeric', month: 'long' });
}

function bilanTexte(b) {
    const pl = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;
    const lignes = [
        `Bilan d'exercices, du ${bilanDate(b.debut)} au ${bilanDate(b.fin)}`, '',
        `${pl(b.seances, 'séance')} sur ${pl(b.joursActifs, 'jour')} (${b.minutes} min au total)` +
            (b.interrompues ? `, dont ${pl(b.interrompues, 'interrompue')}` : '')
    ];
    if (b.effort !== null) lignes.push(`Effort moyen : ${bilanNombre(b.effort)}/10`);
    if (b.douleurMoyenne !== null) {
        const n = b.douleur.length;
        lignes.push(`Douleur moyenne : ${bilanNombre(b.douleurMoyenne)}/10, maximum ${b.douleurMax}/10 (${pl(n, 'séance')} ${n > 1 ? 'notées' : 'notée'})`);
    }
    if (b.exercices.length) {
        lignes.push('', 'Exercices faits');
        b.exercices.forEach(e => {
            const vrai = e.vraiNom && idNormalize(e.vraiNom) !== idNormalize(e.nom) ? ` (${e.vraiNom})` : '';
            lignes.push(`- ${e.nom}${vrai} : ${e.fois} fois${e.perf ? `, dernière fois ${e.perf}` : ''}`);
        });
    }
    if (b.notes.length) {
        lignes.push('', 'Mes notes');
        b.notes.forEach(n => lignes.push(`- ${bilanDate(n.date)} : ${n.texte}`));
    }
    return lignes.join('\n');
}

/** Courbe de la douleur, échelle fixe 0 à 10, abscisse proportionnelle au temps. */
function bilanCourbe(b) {
    if (b.douleur.length < 2) {
        return '<p class="section-sub">La courbe de douleur apparaît à partir de deux séances où vous avez noté votre ressenti.</p>';
    }
    const L = 340, H = 150, g = 26, d = 12, h = 10, bas = 24;
    const etendue = Math.max(1, b.fin - b.debut);
    const x = date => g + (new Date(date) - b.debut) / etendue * (L - g - d);
    const y = v => h + (10 - v) / 10 * (H - h - bas);
    const pts = b.douleur.map(p => [x(p.date).toFixed(1), y(p.valeur).toFixed(1), p]);
    return `
        <figure class="bilan-courbe">
            <figcaption>Douleur après la séance, de 0 à 10</figcaption>
            <svg viewBox="0 0 ${L} ${H}" role="img" aria-label="Douleur par séance, moyenne ${bilanNombre(b.douleurMoyenne)} sur 10">
                ${[0, 5, 10].map(v => `<line class="grille" x1="${g}" x2="${L - d}" y1="${y(v)}" y2="${y(v)}"/><text x="${g - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
                <text x="${g}" y="${H - 4}">${escapeHtml(bilanDate(b.debut))}</text>
                <text x="${L - d}" y="${H - 4}" text-anchor="end">${escapeHtml(bilanDate(b.fin))}</text>
                <polyline points="${pts.map(p => `${p[0]},${p[1]}`).join(' ')}"/>
                ${pts.map(p => `<g class="point"><circle class="cible" cx="${p[0]}" cy="${p[1]}" r="12"/><circle cx="${p[0]}" cy="${p[1]}" r="4"/><title>${escapeHtml(`${bilanDate(p[2].date)} : ${p[2].valeur}/10`)}</title></g>`).join('')}
            </svg>
            <details><summary>Voir les valeurs</summary><table>
                <tr><th>Date</th><th>Séance</th><th>Douleur</th></tr>
                ${b.douleur.map(p => `<tr><td>${escapeHtml(bilanDate(p.date))}</td><td>${escapeHtml(p.nom)}</td><td>${p.valeur}/10</td></tr>`).join('')}
            </table></details>
        </figure>`;
}

function openBilan() {
    triggerHaptic();
    document.getElementById('modal-bilan').classList.add('active');
    document.body.style.overflow = 'hidden';
    renderBilan();
}

function closeBilan(event) {
    const modal = document.getElementById('modal-bilan');
    if (event && event.target !== modal && event.target.className !== 'close-btn') return;
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function setBilanJours(jours) { bilanJours = jours; renderBilan(); }

function renderBilan() {
    const b = buildBilan(readSessions(), db.exercices, bilanJours);
    document.getElementById('bilan-body').innerHTML = `
        <div class="id-choices">${BILAN_PERIODES.map(j => `<button type="button" class="filter-tag${j === bilanJours ? ' active' : ''}"
            aria-pressed="${j === bilanJours}" onclick="setBilanJours(${j})">${j} jours</button>`).join('')}</div>
        ${b.seances ? `${bilanCourbe(b)}
            <pre id="bilan-texte" class="bilan-texte">${escapeHtml(bilanTexte(b))}</pre>
            <p class="section-sub">Rien n'est envoyé sans vous : relisez, puis copiez ou partagez.</p>
            <button type="button" class="btn-action" onclick="shareBilan()">${navigator.share ? 'Partager' : 'Copier le texte'}</button>`
        : '<p class="section-sub">Aucune séance sur cette période.</p>'}`;
}

async function shareBilan() {
    const texte = document.getElementById('bilan-texte').textContent;
    try {
        if (navigator.share) {
            await navigator.share({ title: "Bilan d'exercices", text: texte });
        } else {
            await navigator.clipboard.writeText(texte);
            closeBilan();
            showSuccess('Bilan copié.');
        }
    } catch (e) {
        if (e && e.name === 'AbortError') return; // partage annulé par l'utilisateur
        closeBilan();
        showError('Copie impossible : sélectionnez le texte du bilan à la main.');
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildBilan, bilanTexte };
}
