"""
Tests E2E du vrai nom des exercices et du bilan pour le physio.
"""
import re
from playwright.sync_api import sync_playwright, expect

BASE_URL = "http://localhost:8000/index.html"
CONSOLE_NOISE = ("favicon", "fonts.googleapis", "ERR_FAILED", "navigator.vibrate")


def fresh_page(context, errors):
    page = context.new_page()
    page.set_default_timeout(15000)
    page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
    page.on("console", lambda m: errors.append(f"{m.type}: {m.text}") if m.type == "error" else None)
    page.goto(BASE_URL)
    page.evaluate("localStorage.clear()")
    page.reload()
    page.locator('.nav-item[data-tab="exercices"]').click()
    return page


def stored(page, ex_id):
    return page.evaluate("(id) => JSON.parse(localStorage.getItem('fitness_data')).exercices.find(e => e.id === id)", ex_id)


def test_real_name(page):
    print("Testing real name card...")
    page.locator("#search-input").fill("figure-of-8")
    expect(page.locator("#exercices-grid .ex-row")).to_have_count(2)
    expect(page.locator(".ledger-alias").first).to_have_text("Huit thoracique")
    page.locator("#exercices-grid .ex-row").first.click()
    carte = page.locator("#modal-ex-identite")
    expect(carte.locator("h3")).to_have_text("Huit thoracique")
    expect(carte.locator(".id-parts ol li")).to_have_count(4)
    expect(carte.locator(".id-video")).to_have_attribute("href", re.compile("EFr8S-4UGU8"))
    expect(page.locator("#modal-ex-video")).to_be_hidden()
    page.evaluate("closeExModal()")
    page.evaluate("clearSearch()")


def test_review(page):
    print("Testing guided review...")
    # Toutes les fiches de départ sont tranchées : aucun bandeau
    expect(page.locator(".id-banner")).to_have_count(0)
    page.evaluate("IDENTITES.find(f => f.cle === 'chevalier').question = 'Où est votre pied avant ?'; renderIdentiteBanner()")
    expect(page.locator(".id-banner")).to_contain_text("1 exercice à préciser")
    # Deux exercices, pour vérifier l'enchaînement
    page.evaluate("openIdentiteReview(['2', '34'])")
    corps = page.locator("#identite-body")
    expect(corps.locator(".id-status")).to_have_text("1 sur 2")
    expect(corps.locator(".modal-title")).to_have_text("Rotation des hanches assis")
    expect(corps.locator(".id-source")).to_contain_text("Alta Physio, première feuille")
    corps.get_by_role("button", name="C'est celui-là").first.click()
    expect(corps.locator(".id-status")).to_have_text("2 sur 2")
    expect(corps.locator(".id-source")).to_contain_text("Santé Pelvienne (Alta)")
    expect(corps.locator(".id-source")).to_contain_text("kneeling hip flexor stretch")
    ex = stored(page, "2")
    assert ex["identite"]["en"] == "Seated pelvic tilt on Swiss ball", ex
    assert ex["nom"] == "Rotation des hanches assis", "Le nom de la feuille ne change pas"
    corps.get_by_role("button", name="Passer").click()
    expect(page.locator("#modal-identite")).not_to_have_class(re.compile("active"))
    page.locator(".id-banner").click()
    corps.get_by_role("button", name="C'est celui-là").first.click()
    expect(page.locator(".id-banner")).to_have_count(0)


def test_find_name(page):
    print("Testing name finder...")
    page.evaluate("""() => { db.exercices.push({id: 'x1', nom: 'Le truc <b>bizarre</b>', type: 'reps', series: 1,
        valeur: 10, repos: 0, description: 'Avec les coudes', tags: '<i>Alta</i>'}); coachSaveDb(); coachRefreshLibrary(); handleSearch(); }""")
    page.locator("#exercices-grid .ex-row", has_text="Le truc").click()
    page.get_by_role("button", name="Retrouver son nom").click()
    corps = page.locator("#identite-body")
    corps.get_by_role("button", name="Assis", exact=True).click()
    corps.get_by_role("button", name="Haut du dos", exact=True).click()
    corps.get_by_role("button", name="Tracer un cercle ou un huit").click()
    expect(corps.locator(".id-option-name").first).to_contain_text("Huit thoracique")
    expect(corps.locator("p > .id-more")).to_have_attribute("href", re.compile("seated%20thoracic"))
    corps.locator("#identite-nom").fill("Pallof press")
    corps.get_by_role("button", name="Garder ce nom").click()
    expect(page.locator("#modal-identite")).not_to_have_class(re.compile("active"))
    assert stored(page, "x1")["identite"]["nom"] == "Pallof press"
    expect(page.locator(".ledger-alias", has_text="Pallof press")).to_have_count(1)

    # « Aucun de ceux-là » : la mauvaise fiche ne revient plus
    page.evaluate("openIdentiteReview(['3'])")
    corps.get_by_role("button", name="Aucun de ceux-là").click()
    expect(corps.locator(".modal-title")).to_have_text("Retrouver son nom")
    page.reload()
    assert page.evaluate("resolveIdentite(db.exercices.find(e => e.id === '3')).statut") == "inconnu"


def test_bilan(page):
    print("Testing physio report...")
    page.evaluate("""() => {
        const jour = n => new Date(Date.now() - n * 86400000).toISOString();
        const ex = [{exId: '6', nom: 'Glissement des bras au mur', type: 'reps', sets: [{valeur: 20}, {valeur: 20}]}];
        localStorage.setItem('fitness_sessions', JSON.stringify([[60, 7], [12, 5], [6, 3], [1, 2]].map(([n, d]) =>
            ({date: jour(n), nom: 'Alta', dureeSec: 600, termine: true, effort: 4, douleur: d, note: n === 1 ? 'Mieux <b>ici</b>' : '', exercices: ex}))));
    }""")
    page.locator('.nav-item[data-tab="stats"]').click()
    page.get_by_role("button", name="Bilan pour mon physio").click()
    texte = page.locator("#bilan-texte")
    expect(texte).to_contain_text("3 séances sur 3 jours")
    expect(texte).to_contain_text("Glissement des bras au mur (Ange au mur assis) : 3 fois")
    expect(texte).to_contain_text("Mieux <b>ici</b>")
    expect(page.locator(".bilan-courbe .point")).to_have_count(3)
    page.get_by_role("button", name="90 jours").click()
    expect(texte).to_contain_text("4 séances")
    page.evaluate("closeBilan()")


def test_evening_session_counts_today(browser, errors):
    print("Testing evening session in Montreal...")
    context = browser.new_context(timezone_id="America/Toronto", viewport={"width": 390, "height": 844})
    context.route(re.compile("https://.*"), lambda route: route.abort())
    page = context.new_page()
    page.clock.set_fixed_time("2026-02-11T02:30:00Z")  # mardi 10 février, 21 h 30 à Montréal
    page.goto(BASE_URL)
    page.evaluate("""localStorage.setItem('fitness_sessions', JSON.stringify([{date: '2026-02-11T02:00:00Z', nom: 'Soir', exercices: []}]))""")
    page.locator('.nav-item[data-tab="stats"]').click()
    dernier = page.locator("#stats-weekly-chart > div").last
    expect(dernier).to_contain_text("Mar")
    assert "--accent" in dernier.locator("div").first.get_attribute("style"), "La séance du soir doit compter pour aujourd'hui"
    context.close()


if __name__ == "__main__":
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 390, "height": 844})
        context.route(re.compile("https://.*"), lambda route: route.abort())
        page = None
        try:
            page = fresh_page(context, errors)
            test_real_name(page)
            test_review(page)
            test_find_name(page)
            test_bilan(page)
            test_evening_session_counts_today(browser, errors)
            reelles = [e for e in errors if not any(b in e for b in CONSOLE_NOISE)]
            if reelles:
                raise AssertionError("Erreurs console : " + " | ".join(reelles))
            print("\n✅ All real-name and report E2E tests completed successfully!")
        except Exception as e:
            print(f"\n❌ Real-name E2E tests failed: {e}")
            exit(1)
        finally:
            context.close()
            browser.close()
