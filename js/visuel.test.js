const test = require('node:test');
const assert = require('node:assert');
const { resolveIdentite, IDENTITES } = require('./identite.js');
const { visuelSources, VISUEL_PHOTOS } = require('./visuel.js');

const sources = ex => visuelSources(ex, resolveIdentite);

test('Le visuel pendant la séance', async (t) => {
    await t.test('un exercice reconnu a ses photos et sa vidéo muette', () => {
        const s = sources({ nom: "Huit de l'infini" });
        assert.strictEqual(s.photos.length, 3);
        assert.strictEqual(s.photos[0], 'https://i.ytimg.com/vi/EFr8S-4UGU8/hq1.jpg');
        assert.strictEqual(s.video.type, 'youtube');
        assert.match(s.video.src, /embed\/EFr8S-4UGU8\?.*mute=1/);
        assert.ok(s.credit);
    });

    await t.test("l'image et la vidéo de l'exercice passent d'abord", () => {
        const s = sources({ nom: "Huit de l'infini", image: 'https://a.test/i.jpg', videoUrl: 'https://a.test/v.mp4' });
        assert.deepStrictEqual(s, {
            photos: ['https://a.test/i.jpg'], video: { type: 'fichier', src: 'https://a.test/v.mp4' }, credit: '', lien: ''
        });
    });

    await t.test('jamais la démonstration d\'un mouvement incertain', () => {
        const option = IDENTITES[0].options[0];
        assert.deepStrictEqual(visuelSources({ nom: 'x' }, () => ({ statut: 'a-confirmer', option })),
            { photos: [], video: null, credit: '', lien: '' });
        assert.strictEqual(sources({ nom: 'Inconnu au bataillon' }).video, null);
    });

    await t.test('une adresse vidéo douteuse est ignorée', () => {
        assert.strictEqual(sources({ nom: 'Inconnu', videoUrl: 'javascript:alert(1)' }).video, null);
    });

    await t.test('les photos triées visent des vidéos des fiches', () => {
        const ids = new Set(IDENTITES.flatMap(f => f.options).filter(o => o.video).map(o => o.video[0]));
        Object.entries(VISUEL_PHOTOS).forEach(([id, n]) => {
            assert.ok(ids.has(id), id);
            assert.ok(n.length && n.every(i => i >= 0 && i <= 3), id);
        });
    });
});
