const test = require('node:test');
const assert = require('node:assert');
const store = require('./store.js');
const id = require('./identite.js');
// Dans la page, ces fonctions sont partagées entre scripts classiques.
Object.assign(globalThis, { formatPerf: store.formatPerf, dayKey: store.dayKey, resolveIdentite: id.resolveIdentite, idNormalize: id.idNormalize });
const { buildBilan, bilanTexte } = require('./bilan.js');

const FIN = new Date(2026, 1, 20, 12);
const seance = (j, h, plus) => Object.assign({
    date: new Date(2026, 1, j, h).toISOString(), nom: 'Alta', dureeSec: 600, termine: true,
    exercices: [{ exId: '3', nom: "Huit de l'infini", type: 'reps', sets: [{ valeur: 20 }] }]
}, plus);
const EX = [{ id: '3', nom: "Huit de l'infini" }, { id: '34', nom: 'Étirement en chevalier' }];

test('Bilan pour le physio', async (t) => {
    await t.test('compte la période, bornes comprises', () => {
        const b = buildBilan([seance(6, 23), seance(7, 0), seance(20, 8), seance(20, 9), seance(21, 8)], EX, 14, FIN);
        assert.strictEqual(b.seances, 3);
        assert.strictEqual(b.joursActifs, 2);
        assert.strictEqual(b.minutes, 30);
        assert.strictEqual(b.exercices[0].fois, 3);
        assert.strictEqual(b.exercices[0].vraiNom, 'Huit thoracique');
    });
    await t.test('zéro douleur est une réponse, vide ne l\'est pas', () => {
        const b = buildBilan([seance(18, 8, { douleur: 0 }), seance(19, 8, { douleur: 3 }), seance(20, 8, { douleur: null }), seance(20, 9)], EX, 14, FIN);
        assert.strictEqual(b.douleur.length, 2);
        assert.strictEqual(b.douleurMoyenne, 1.5);
        assert.match(bilanTexte(b), /Douleur moyenne : 1,5\/10, maximum 3\/10 \(2 séances notées\)/);
    });
    await t.test('un nom incertain n\'est pas transmis au physio', () => {
        const fiche = id.IDENTITES.find(f => f.cle === 'chevalier');
        fiche.question = 'Où est votre pied avant ?';
        const b = buildBilan([seance(20, 8, { exercices: [{ exId: '34', nom: 'Étirement en chevalier', type: 'secs', sets: [{ valeur: 60 }] }] })], EX, 14, FIN);
        delete fiche.question;
        assert.strictEqual(b.exercices[0].vraiNom, '');
    });
    await t.test('texte lisible, notes comprises, et période vide', () => {
        const texte = bilanTexte(buildBilan([seance(20, 8, { note: 'Genou sensible', effort: 4 })], EX, 14, FIN));
        assert.match(texte, /^Bilan d'exercices, du 7 février au 20 février/);
        assert.match(texte, /1 séance sur 1 jour/);
        assert.match(texte, /Huit de l'infini \(Huit thoracique\) : 1 fois/);
        assert.match(texte, /Genou sensible/);
        assert.strictEqual(buildBilan(null, null, 14, FIN).seances, 0);
    });
});
