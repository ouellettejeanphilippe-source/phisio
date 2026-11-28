const test = require('node:test');
const assert = require('node:assert');
const { getExImage } = require('./utils.js');

test('getExImage function', async (t) => {
    await t.test('returns the original image URL if provided', () => {
        const ex = { nom: 'Pompes', image: 'https://example.com/image.jpg' };
        const result = getExImage(ex);
        assert.strictEqual(result, 'https://example.com/image.jpg');
    });

    await t.test('returns plank SVG for plank-related keywords', () => {
        const keywords = ['pompe', 'push', 'gainage', 'planche'];
        keywords.forEach(keyword => {
            const ex = { nom: keyword };
            const result = getExImage(ex);
            assert.ok(result.startsWith('data:image/svg+xml'), `Failed for ${keyword}`);
            // Check for specific element that characterizes the plank SVG (e.g., the ground line)
            assert.ok(decodeURIComponent(result).includes('x1="30" y1="300" x2="370" y2="300"'), `SVG for ${keyword} missing ground line`);
        });
    });

    await t.test('returns pull-up SVG for pull-up-related keywords', () => {
        const keywords = ['traction', 'pull', 'muscle up'];
        keywords.forEach(keyword => {
            const ex = { nom: keyword };
            const result = getExImage(ex);
            assert.ok(result.startsWith('data:image/svg+xml'), `Failed for ${keyword}`);
            // Check for the bar line
            assert.ok(decodeURIComponent(result).includes('x1="100" y1="100" x2="300" y2="100"'), `SVG for ${keyword} missing bar line`);
        });
    });

    await t.test('returns squat SVG for squat-related keywords', () => {
        const keywords = ['squat', 'fente', 'chaise', 'leg'];
        keywords.forEach(keyword => {
            const ex = { nom: keyword };
            const result = getExImage(ex);
            assert.ok(result.startsWith('data:image/svg+xml'), `Failed for ${keyword}`);
            // Check for the calf line
            assert.ok(decodeURIComponent(result).includes('x1="250" y1="220" x2="250" y2="300"'), `SVG for ${keyword} missing calf line`);
        });
    });

    await t.test('returns crunch SVG for abdominal-related keywords', () => {
        const keywords = ['abdo', 'crunch', 'sit'];
        keywords.forEach(keyword => {
            const ex = { nom: keyword };
            const result = getExImage(ex);
            assert.ok(result.startsWith('data:image/svg+xml'), `Failed for ${keyword}`);
            // Check for the bent legs
            assert.ok(decodeURIComponent(result).includes('points="180,280 130,200 80,280"'), `SVG for ${keyword} missing bent legs`);
        });
    });

    await t.test('returns running SVG for run-related keywords', () => {
        const keywords = ['course', 'run', 'sprint', 'jog'];
        keywords.forEach(keyword => {
            const ex = { nom: keyword };
            const result = getExImage(ex);
            assert.ok(result.startsWith('data:image/svg+xml'), `Failed for ${keyword}`);
            // Check for the front arm
            assert.ok(decodeURIComponent(result).includes('points="215,160 160,180 140,140"'), `SVG for ${keyword} missing front arm`);
        });
    });

    await t.test('returns default dumbbell SVG for unknown exercise', () => {
        const ex = { nom: 'un connu' };
        const result = getExImage(ex);
        assert.ok(result.startsWith('data:image/svg+xml'));
        // Check for the dumbbell handle
        assert.ok(decodeURIComponent(result).includes('x="185" y="100" width="30" height="200"'), 'SVG missing dumbbell handle');
    });

    await t.test('handles missing or empty name by returning default SVG', () => {
        const cases = [{}, { nom: '' }, { nom: null }];
        cases.forEach(ex => {
            const result = getExImage(ex);
            assert.ok(result.startsWith('data:image/svg+xml'));
            assert.ok(decodeURIComponent(result).includes('x="185" y="100" width="30" height="200"'));
        });
    });
});

const { rxParts, rxHtml, formatShortDuration, hasOwnImage } = require('./utils.js');

test('formatShortDuration', () => {
    assert.strictEqual(formatShortDuration(45), '45 s');
    assert.strictEqual(formatShortDuration(60), '1 min');
    assert.strictEqual(formatShortDuration(90), '1 min 30');
    assert.strictEqual(formatShortDuration(300), '5 min');
});

test('rxParts écrit la prescription comme la feuille du physio', () => {
    const textes = ex => rxParts(ex).map(p => p.text);
    assert.deepStrictEqual(textes({ type: 'reps', series: 2, valeur: 10, repos: 60, frequence: 5 }),
        ['2 × 10 rép.', 'repos 1 min', '5×/sem.']);
    // Une seule série : pas de « 1 × », pas de repos entre séries
    assert.deepStrictEqual(textes({ type: 'reps', series: 1, valeur: 30, repos: 30, par_jour: 3 }),
        ['30 rép.', '3×/jour']);
    // La fréquence quotidienne prime sur l'hebdomadaire
    assert.deepStrictEqual(textes({ type: 'secs', series: 3, valeur: 45, repos: 30, par_jour: 2, frequence: 5 }),
        ['3 × 45 s', 'repos 30 s', '2×/jour']);
    assert.deepStrictEqual(textes({ type: 'kegel', series: 3, valeur: 10, repos: 60 }),
        ['3 × 10 contractions', 'repos 1 min']);
    assert.deepStrictEqual(textes({ type: 'reps', series: 4, valeur: 10, unilateral: true }),
        ['4 × 10 rép. par côté']);
    assert.deepStrictEqual(textes({ type: 'poids', series: 3, valeur: 12, poids: 2.5 }),
        ['3 × 12 rép. à 2.5 kg']);
});

test('rxHtml échappe et met la dose en avant', () => {
    const html = rxHtml({ type: 'reps', series: 2, valeur: 10, par_jour: 3 });
    assert.ok(html.startsWith('<b>2 × 10 rép.</b>'));
    assert.ok(html.includes('class="rx-daily"'));
});

test('hasOwnImage', () => {
    assert.strictEqual(hasOwnImage({ image: 'https://x/y.png' }), true);
    assert.strictEqual(hasOwnImage({ image: '  ' }), false);
    assert.strictEqual(hasOwnImage({}), false);
});

test('rxParts affiche le déroulé d\'une répétition', () => {
    const textes = ex => rxParts(ex).map(p => p.text);
    assert.deepStrictEqual(
        textes({ type: 'kegel', series: 3, valeur: 10, repos: 60,
            etapes: [{ nom: 'Expirez, contractez', secs: 5 }, { nom: 'Inspirez, relâchez', secs: 5 }] }),
        ['3 × 10 rép.', 'expirez, contractez 5 s → inspirez, relâchez 5 s', 'repos 1 min']);
    const quatre = [1, 2, 3, 4].map(i => ({ nom: `É${i}`, secs: 1.5 }));
    assert.deepStrictEqual(textes({ type: 'reps', series: 1, valeur: 5, etapes: quatre }),
        ['5 rép.', '4 étapes, 6 s par rép.']);
    // Un maintien n'a pas de déroulé
    assert.deepStrictEqual(textes({ type: 'secs', series: 1, valeur: 30, etapes: quatre }), ['30 s']);
});
