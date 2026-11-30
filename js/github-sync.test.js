const test = require('node:test');
const assert = require('node:assert');
const {
    ghParseRepo,
    ghHash,
    ghNormalize,
    ghFingerprint,
    ghParseRemote,
    ghMergeHistory,
    ghPlanSync,
    ghEncodeBase64,
    ghDecodeBase64
} = require('./github-sync.js');

const ex = (id, nom) => ({ id, nom: nom || id, type: 'reps' });
const carnet = (exercices, extra) => ghNormalize(Object.assign({
    data: { exercices, plans: [{ id: 'p1', nom: 'Routine', exercices_ids: exercices.map(e => e.id) }] }
}, extra || {}));
const seance = (date, planId) => ({ date, planId: planId || 'p1', duree: 60 });

test('ghParseRepo', async (t) => {
    await t.test('lit « proprietaire/depot »', () => {
        assert.deepStrictEqual(ghParseRepo(' jean/carnet-physio '), { owner: 'jean', repo: 'carnet-physio' });
    });
    await t.test('lit une adresse github.com', () => {
        assert.deepStrictEqual(ghParseRepo('https://github.com/jean/carnet.donnees.git'), { owner: 'jean', repo: 'carnet.donnees' });
        assert.deepStrictEqual(ghParseRepo('github.com/jean/carnet/'), { owner: 'jean', repo: 'carnet' });
    });
    await t.test('refuse une saisie qui ne désigne pas un dépôt', () => {
        ['', 'carnet', 'jean/', 'jean/a/b', 'jean/..', 'je an/carnet', 'jean/car?net', null].forEach(v => {
            assert.strictEqual(ghParseRepo(v), null, String(v));
        });
    });
});

test('ghEncodeBase64 / ghDecodeBase64', () => {
    const texte = 'Séance « été » — ●●○ 💪'.repeat(5000);
    assert.strictEqual(ghDecodeBase64(ghEncodeBase64(texte)), texte);
    // GitHub renvoie le base64 coupé en lignes
    assert.strictEqual(ghDecodeBase64('w6l0\nw6k=\n'), 'été');
});

test('ghNormalize et ghFingerprint', async (t) => {
    await t.test('ignore les réglages, la date et les champs calculés', () => {
        const a = ghNormalize({ exportedAt: 'a', data: { exercices: [Object.assign(ex('e1'), { tagsArray: ['x'] })], plans: [] }, settings: { syncUrl: 'u' } });
        const b = ghNormalize({ exportedAt: 'b', data: { exercices: [ex('e1')], plans: [] } });
        assert.deepStrictEqual(a.settings, {});
        assert.strictEqual('tagsArray' in a.data.exercices[0], false);
        assert.strictEqual(ghFingerprint(a), ghFingerprint(b));
    });
    await t.test('change quand le contenu change', () => {
        assert.notStrictEqual(ghFingerprint(carnet([ex('e1')])), ghFingerprint(carnet([ex('e1', 'Autre')])));
        assert.notStrictEqual(ghHash('ab'), ghHash('ba'));
    });
    await t.test('ne modifie pas la saisie', () => {
        const source = { data: { exercices: [Object.assign(ex('e1'), { tagsArray: ['x'] })], plans: [] } };
        ghNormalize(source);
        assert.deepStrictEqual(source.data.exercices[0].tagsArray, ['x']);
    });
});

test('ghParseRemote', async (t) => {
    await t.test('accepte un carnet, même vide', () => {
        const r = ghParseRemote(JSON.stringify({ format: 'fittrack-backup', data: { exercices: [], plans: [] } }));
        assert.strictEqual(r.ok, true);
        assert.deepStrictEqual(r.payload.sessions, []);
    });
    await t.test('refuse tout autre fichier', () => {
        ['pas du json', '[]', '{"data":{}}', '{"format":"autre","data":{}}', '{"format":"fittrack-backup"}'].forEach(v => {
            assert.strictEqual(ghParseRemote(v).ok, false, v);
        });
    });
});

test('ghMergeHistory garde le plus grand compteur', () => {
    assert.deepStrictEqual(ghMergeHistory({ a: 2, b: 5 }, { a: 4, b: 1, c: 3 }), { a: 4, b: 5, c: 3 });
});

test('ghPlanSync', async (t) => {
    await t.test('dépôt vide : on envoie l\'appareil', () => {
        const local = carnet([ex('e1')]);
        const plan = ghPlanSync({ local, remote: null, remoteSha: null, lastSha: null, lastPrint: null });
        assert.deepStrictEqual([plan.mode, plan.applyLocal, plan.push], ['init', false, true]);
        assert.strictEqual(plan.payload, local);
    });

    await t.test('contenus identiques : rien à faire', () => {
        const plan = ghPlanSync({ local: carnet([ex('e1')]), remote: carnet([ex('e1')]), remoteSha: 's2', lastSha: 's1', lastPrint: 'x' });
        assert.deepStrictEqual([plan.mode, plan.applyLocal, plan.push], ['same', false, false]);
    });

    await t.test('seul l\'appareil a changé : il remplace le dépôt, suppressions comprises', () => {
        const avant = carnet([ex('e1'), ex('e2')]);
        const local = carnet([ex('e1')]);
        const plan = ghPlanSync({ local, remote: avant, remoteSha: 's1', lastSha: 's1', lastPrint: ghFingerprint(avant) });
        assert.deepStrictEqual([plan.mode, plan.applyLocal, plan.push], ['push', false, true]);
        assert.deepStrictEqual(plan.payload.data.exercices.map(e => e.id), ['e1']);
    });

    await t.test('seul le dépôt a changé : il remplace l\'appareil, suppressions comprises', () => {
        const local = carnet([ex('e1'), ex('e2')]);
        const remote = carnet([ex('e2', 'Renommé')]);
        const plan = ghPlanSync({ local, remote, remoteSha: 's2', lastSha: 's1', lastPrint: ghFingerprint(local) });
        assert.deepStrictEqual([plan.mode, plan.applyLocal, plan.push], ['pull', true, false]);
        assert.deepStrictEqual(plan.payload.data.exercices, [ex('e2', 'Renommé')]);
    });

    await t.test('les deux ont changé : tout est réuni, l\'appareil l\'emporte sur une même fiche', () => {
        const base = carnet([ex('e1')]);
        const local = carnet([ex('e1', 'Ici'), ex('local')], { sessions: [seance('2026-03-02T10:00:00Z')], history: { p1: 3 } });
        const remote = carnet([ex('e1', 'Ailleurs'), ex('distant')], { sessions: [seance('2026-03-01T10:00:00Z')], history: { p1: 2 } });
        const plan = ghPlanSync({ local, remote, remoteSha: 's2', lastSha: 's1', lastPrint: ghFingerprint(base) });
        assert.deepStrictEqual([plan.mode, plan.applyLocal, plan.push], ['merge', true, true]);
        const noms = Object.fromEntries(plan.payload.data.exercices.map(e => [e.id, e.nom]));
        assert.deepStrictEqual(noms, { e1: 'Ici', distant: 'distant', local: 'local' });
        assert.deepStrictEqual(plan.payload.sessions.map(s => s.date), ['2026-03-01T10:00:00Z', '2026-03-02T10:00:00Z']);
        assert.deepStrictEqual(plan.payload.history, { p1: 3 });
    });

    await t.test('première rencontre : le dépôt l\'emporte, les créations de l\'appareil restent', () => {
        const local = carnet([ex('e1', 'Contenu de départ'), ex('custom_1')]);
        const remote = carnet([ex('e1', 'Modifié sur le téléphone')], { logs: { e1: [{ date: '2026-03-01', volume: 10 }] } });
        const plan = ghPlanSync({ local, remote, remoteSha: 's1', lastSha: null, lastPrint: null });
        assert.strictEqual(plan.mode, 'merge');
        const noms = Object.fromEntries(plan.payload.data.exercices.map(e => [e.id, e.nom]));
        assert.deepStrictEqual(noms, { e1: 'Modifié sur le téléphone', custom_1: 'custom_1' });
        assert.strictEqual(plan.payload.logs.e1.length, 1);
        assert.deepStrictEqual([plan.applyLocal, plan.push], [true, true]);
    });

    await t.test('première rencontre sans création locale : rien à renvoyer au dépôt', () => {
        const remote = carnet([ex('e1', 'Modifié'), ex('e2')]);
        const plan = ghPlanSync({ local: carnet([ex('e1')]), remote, remoteSha: 's1', lastSha: null, lastPrint: null });
        assert.deepStrictEqual([plan.mode, plan.applyLocal, plan.push], ['merge', true, false]);
    });

    await t.test('un appareil vidé ne vide jamais le dépôt', () => {
        const avant = carnet([ex('e1')]);
        const vide = ghNormalize({ data: { exercices: [], plans: [] } });
        const plan = ghPlanSync({ local: vide, remote: avant, remoteSha: 's1', lastSha: 's1', lastPrint: ghFingerprint(avant) });
        assert.deepStrictEqual([plan.mode, plan.applyLocal, plan.push], ['merge', true, false]);
        assert.deepStrictEqual(plan.payload.data.exercices, [ex('e1')]);
    });
});
