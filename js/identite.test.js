const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const id = require('./identite.js');

test('Le vrai nom des exercices', async (t) => {
    await t.test('chaque exercice de départ a sa fiche', () => {
        const source = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
        const bloc = source.slice(0, source.indexOf('"plans": ['));
        const noms = Array.from(bloc.matchAll(/"nom": "([^"]+)"/g), m => m[1]);
        const maj = source.slice(source.indexOf('const SEED_UPDATES'), source.indexOf("id: 'p-alta-2026'"));
        const nomsMaj = Array.from(maj.matchAll(/^\s+nom: (["'])(.+)\1,$/gm), m => m[2]);
        assert.strictEqual(noms.length, 36);
        assert.strictEqual(nomsMaj.length, 5);
        const sans = noms.concat(nomsMaj).filter(nom => !id.findIdentite({ nom }));
        assert.deepStrictEqual(sans, []);
    });

    await t.test('les fiches sont complètes et cohérentes', () => {
        const cles = new Set();
        const feuilles = new Set();
        const videos = new Set();
        id.IDENTITES.forEach(f => {
            assert.ok(!cles.has(f.cle), f.cle); cles.add(f.cle);
            f.noms.map(id.idNormalize).forEach(n => { assert.ok(!feuilles.has(n), n); feuilles.add(n); });
            f.pos.forEach(p => assert.ok(id.IDENTITE_POSITIONS[p] && id.ID_EN.pos[p], `${f.cle} ${p}`));
            f.zones.forEach(z => assert.ok(id.IDENTITE_ZONES[z] && id.ID_EN.zone[z], `${f.cle} ${z}`));
            f.gestes_cles.forEach(g => assert.ok(id.IDENTITE_GESTES[g] && id.ID_EN.geste[g], `${f.cle} ${g}`));
            if (f.question) assert.ok(f.options.length > 1 && f.options.every(o => o.quand), f.cle);
            f.options.forEach(o => {
                const d = id.decortique(f, o);
                assert.ok(o.nom && o.en && d.position && d.etapes.length && d.sentir && d.eviter, f.cle);
                if (!o.video) return;
                assert.match(o.video[0], /^[\w-]{11}$/);
                assert.ok(o.video[1] && o.video[2] && !videos.has(o.video[0]), o.video[0]);
                videos.add(o.video[0]);
            });
        });
    });

    await t.test('le huit de l\'infini est le figure-of-8 thoracique', () => {
        ["Huit de l'infini", 'huit de l’infini, coudes tenus', 'Thoracic figure-of-8'].forEach(nom => {
            const r = id.resolveIdentite({ nom });
            assert.strictEqual(r.statut, 'reconnu', nom);
            assert.strictEqual(r.option.en, 'Thoracic figure-of-8');
        });
    });

    await t.test('un doute se demande, un choix se retient', () => {
        // Plus aucune fiche de départ n'est ambiguë : on en rend une ambiguë ici.
        const fiche = id.IDENTITES.find(f => f.cle === 'chevalier');
        fiche.question = 'Où est votre pied avant ?';
        const ex = { nom: 'Étirement en chevalier' };
        assert.strictEqual(id.resolveIdentite(ex).statut, 'a-confirmer');
        assert.strictEqual(id.identitesAConfirmer([ex, { nom: 'Planche' }]).length, 1);
        ex.identite = { cle: 'chevalier', en: 'Half-kneeling adductor stretch', statut: 'confirme' };
        ex.nom = 'Renommé par moi';
        const r = id.resolveIdentite(ex);
        assert.strictEqual(r.statut, 'confirme');
        assert.match(id.decortique(r.fiche, r.option).sentir, /cuisse/);
        delete fiche.question;
    });

    await t.test('les réponses de l\'utilisateur sont les mouvements par défaut', () => {
        const attendu = {
            "Étirement du dos vers l'arrière": 'Seated thoracic extension',
            'Extension neutre du dos, coudes levés': 'Seated thoracic extension, hands behind neck',
            'Extension et rétraction avec élastique': 'Resistance band shoulder extension',
            'Respirations avec lever de jambes': 'Supine double leg raise',
            'Rotation des hanches assis': 'Seated pelvic tilt on Swiss ball',
            'Étirement en chevalier': 'Half-kneeling hip flexor stretch'
        };
        Object.keys(attendu).forEach(nom => {
            const r = id.resolveIdentite({ nom });
            assert.strictEqual(r.statut, 'reconnu', nom);
            assert.strictEqual(r.option.en, attendu[nom]);
        });
    });

    await t.test('provenance : feuille, programmes, voisins, mots-clés', () => {
        const ex = { id: 2, nom: 'B', tags: 'Mobilité, Alta', video: 'hip+flexor' };
        const p = id.identiteProvenance(ex, [{ nom: 'P1', exercices_ids: ['1', '2', '3'] }], [{ id: '1', nom: 'A' }, ex, { id: '3', nom: 'C' }]);
        assert.deepStrictEqual(p, { feuille: 'Alta Physio, première feuille', programmes: ['P1'], voisins: ['A', 'C'], motsVideo: 'hip flexor' });
        assert.strictEqual(id.identiteProvenance({ id: 9, tags: 'PDF 2' }, [], []).feuille, 'clinique St-Luc, fiche 2');
        assert.deepStrictEqual(id.identiteProvenance({ id: 9 }), { feuille: '', programmes: [], voisins: [], motsVideo: '' });
    });

    await t.test('jamais de rapprochement approximatif', () => {
        assert.strictEqual(id.resolveIdentite({ nom: 'Planche inversée' }).statut, 'inconnu');
        assert.strictEqual(id.resolveIdentite({ nom: '' }).statut, 'inconnu');
        assert.strictEqual(id.resolveIdentite({ nom: 'Planche', identite: { statut: 'autre' } }).statut, 'inconnu');
        const main = id.resolveIdentite({ nom: 'Truc', identite: { nom: 'Pallof press', statut: 'confirme' } });
        assert.strictEqual(main.statut, 'confirme');
        assert.strictEqual(main.option.nom, 'Pallof press');
    });

    await t.test('recherche par vrai nom, alias, sans accents', () => {
        const ex = { nom: 'Glissement des bras au mur', tags: 'Posture' };
        ['wall angel', 'ange au mur', 'glissement', 'POSTURE', ''].forEach(q => assert.ok(id.exMatchesSearch(ex, q), q));
        assert.ok(!id.exMatchesSearch(ex, 'squat'));
        assert.ok(id.exMatchesSearch({ nom: 'Équilibre' }, 'equilibre'));
    });

    await t.test('retrouver un nom à partir du mouvement', () => {
        const r = id.rankIdentites({ pos: 'assis', zone: 'thorax', geste: 'cercle' });
        assert.strictEqual(r[0].option.en, 'Thoracic figure-of-8');
        assert.deepStrictEqual(id.rankIdentites({}), []);
        assert.strictEqual(id.identiteQuery({}), '');
        assert.match(id.identiteQuery({ pos: 'ventre', geste: 'lever' }), /^prone raise/);
    });
});
