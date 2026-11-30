"""
Tests E2E de la synchronisation entre appareils par GitHub.

Deux contextes de navigateur jouent deux appareils reliés au même dépôt. GitHub
est simulé : un dépôt privé en mémoire, qui refuse une écriture faite à partir
d'une version périmée, comme le vrai.
"""
import base64
import hashlib
import json
from playwright.sync_api import sync_playwright, expect

BASE_URL = "http://localhost:8000/index.html"
JETON = "jeton-de-test"
FICHIER = "carnet-physio.json"
CORS = {
    "access-control-allow-origin": "*",
    "access-control-allow-headers": "*",
    "access-control-allow-methods": "GET, PUT, OPTIONS",
}
CONSOLE_NOISE = ("favicon", "fonts.googleapis", "ERR_FAILED", "navigator.vibrate")
# Les refus simulés (401, 404, 409) font partie du scénario ; le navigateur les
# signale tous par cette même ligne de console.
REFUS_SIMULES = "Failed to load resource: the server responded with a status of 4"


class FauxGitHub:
    """Un dépôt privé « jean/carnet » et un dépôt public « jean/public »."""

    def __init__(self):
        self.contenu = None  # octets du fichier
        self.ecritures = 0

    def sha(self):
        return hashlib.sha1(self.contenu).hexdigest()

    def carnet(self):
        return json.loads(self.contenu.decode("utf-8"))

    def repondre(self, route, status, corps=None):
        route.fulfill(status=status, headers=dict(CORS, **{"content-type": "application/json"}),
                      body=json.dumps(corps if corps is not None else {}))

    def handle(self, route):
        req = route.request
        if req.method == "OPTIONS":
            return route.fulfill(status=204, headers=CORS)
        if req.headers.get("authorization") != f"Bearer {JETON}":
            return self.repondre(route, 401, {"message": "Bad credentials"})

        chemin = req.url.split("api.github.com", 1)[1]
        if chemin == "/repos/jean/public":
            return self.repondre(route, 200, {"private": False})
        if chemin == "/repos/jean/carnet":
            return self.repondre(route, 200, {"private": True})
        if chemin != f"/repos/jean/carnet/contents/{FICHIER}":
            return self.repondre(route, 404, {"message": "Not Found"})

        if req.method == "GET":
            if self.contenu is None:
                return self.repondre(route, 404, {"message": "Not Found"})
            return self.repondre(route, 200, {
                "sha": self.sha(), "encoding": "base64",
                "content": base64.encodebytes(self.contenu).decode("ascii"),
            })
        if req.method == "PUT":
            corps = json.loads(req.post_data)
            attendu = self.sha() if self.contenu is not None else None
            if corps.get("sha") != attendu:
                return self.repondre(route, 409, {"message": "is at a different sha"})
            self.contenu = base64.b64decode(corps["content"])
            self.ecritures += 1
            return self.repondre(route, 200, {"content": {"sha": self.sha()}})
        return self.repondre(route, 405)


def build_data(extra=None):
    exercices = [
        {"id": "e1", "nom": "Pont fessier", "type": "reps", "series": 1, "valeur": 2,
         "repos": 0, "description": "Montez le bassin.", "tags": "Fessiers"},
        {"id": "e2", "nom": "Bascule du bassin", "type": "reps", "series": 1, "valeur": 2,
         "repos": 0, "description": "Basculez.", "tags": "Bassin"},
    ] + (extra or [])
    plans = [{"id": "p1", "nom": "Mobilité douce", "description": "", "goal": 2,
              "exercices_ids": ["e1", "e2"]}]
    return {"exercices": exercices, "plans": plans}


def new_device(browser, github, errors, data):
    context = browser.new_context(viewport={"width": 390, "height": 844})
    context.route("https://fonts.googleapis.com/**", lambda route: route.abort())
    context.route("https://fonts.gstatic.com/**", lambda route: route.abort())
    context.route("https://api.github.com/**", github.handle)
    page = context.new_page()
    page.set_default_timeout(20000)
    page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
    page.on("console", lambda m: errors.append(f"{m.type}: {m.text}") if m.type == "error" else None)
    page.goto(BASE_URL)
    page.evaluate("localStorage.clear()")
    page.evaluate("(d) => localStorage.setItem('fitness_data', JSON.stringify(d))", data)
    page.evaluate("localStorage.setItem('fitness_seed_version', '99')")
    page.reload()
    expect(page.locator("#today-section")).to_be_visible()
    return page


def open_settings(page):
    page.evaluate("switchTab('settings')")
    expect(page.locator("#gh-card")).to_be_visible()


def connect(page, repo):
    open_settings(page)
    page.locator("#gh-repo").fill(repo)
    page.locator("#gh-token").fill(JETON)
    page.locator("#btn-gh-connect").click()


def noms(page):
    return page.evaluate("JSON.parse(localStorage.getItem('fitness_data')).exercices.map(e => e.nom)")


def test_public_repo_refused(page, github):
    print("Testing public repository is refused...")
    connect(page, "jean/public")
    expect(page.locator("#error-container")).to_contain_text("public")
    expect(page.locator("#gh-setup")).to_be_visible()
    assert page.evaluate("localStorage.getItem('fitness_github_token')") is None
    assert github.contenu is None
    print("Public repository refused: OK")


def test_first_device_uploads(page, github):
    print("Testing first device upload...")
    connect(page, "https://github.com/jean/carnet")
    expect(page.locator("#success-container")).to_contain_text("Carnet envoyé")
    expect(page.locator("#gh-connected")).to_be_visible()
    expect(page.locator("#gh-repo-name")).to_have_text("jean/carnet")
    expect(page.locator("#gh-status")).to_contain_text("Dernière synchronisation")
    carnet = github.carnet()
    assert [e["nom"] for e in carnet["data"]["exercices"]] == ["Pont fessier", "Bascule du bassin"]
    # Le jeton ne quitte jamais l'appareil
    assert JETON not in github.contenu.decode("utf-8")
    assert JETON not in page.evaluate("JSON.stringify(buildBackup())")
    assert page.locator("#gh-token").input_value() == ""
    print("First device upload: OK")


def test_second_device_merges(page_b, github):
    print("Testing second device merge...")
    connect(page_b, "jean/carnet")
    expect(page_b.locator("#success-container")).to_contain_text("réuni")
    # Sa création part dans le dépôt, sans doublon du contenu commun
    assert [e["id"] for e in github.carnet()["data"]["exercices"]] == ["e1", "e2", "custom_b"]
    assert noms(page_b) == ["Pont fessier", "Bascule du bassin", "Étirement du piriforme"]
    print("Second device merge: OK")


def test_changes_travel_both_ways(page_a, page_b, github):
    print("Testing changes travel between devices...")
    # A reçoit la création de B
    page_a.locator("#btn-gh-sync").click()
    expect(page_a.locator("#success-container")).to_contain_text("mis à jour depuis le dépôt")
    assert "Étirement du piriforme" in noms(page_a)
    assert "Étirement du piriforme" in page_a.evaluate("db.exercices.map(e => e.nom)")

    # A supprime un exercice, en renomme un autre et fait une séance
    page_a.evaluate("""() => {
        db.exercices = db.exercices.filter(e => e.id !== 'e2');
        db.exercices.find(e => e.id === 'e1').nom = 'Pont fessier lent';
        coachSaveDb();
        writeJSON(STORE_KEYS.sessions, [{ date: new Date().toISOString(), planId: 'p1', duree: 120 }]);
    }""")
    avant = github.ecritures
    assert page_a.evaluate("ghSync()") == "push"
    assert github.ecritures == avant + 1

    # B, rouverte, se met à jour toute seule : la suppression arrive aussi
    page_b.reload()
    page_b.wait_for_function(
        "JSON.parse(localStorage.getItem('fitness_data')).exercices.length === 2")
    assert noms(page_b) == ["Pont fessier lent", "Étirement du piriforme"]
    assert page_b.evaluate("readSessions().length") == 1
    assert page_b.evaluate("db.exercices.length") == 2
    # Une copie de secours permet d'annuler
    assert page_b.evaluate("readSnapshot().label") == "avant synchronisation GitHub"

    # Sans changement, aucune écriture dans le dépôt
    avant = github.ecritures
    assert page_a.evaluate("ghSync()") == "same"
    assert page_b.evaluate("ghSync()") == "same"
    assert github.ecritures == avant
    print("Changes travel both ways: OK")


def test_concurrent_edits_are_merged(page_a, page_b, github):
    print("Testing concurrent edits...")
    page_a.evaluate("""() => {
        db.exercices.push({ id: 'custom_a', nom: 'Chat-vache', type: 'reps', series: 1, valeur: 5, tags: '' });
        coachSaveDb();
    }""")
    page_b.evaluate("""() => {
        db.exercices.push({ id: 'custom_b2', nom: 'Respiration', type: 'secs', series: 1, valeur: 30, tags: '' });
        coachSaveDb();
    }""")
    assert page_a.evaluate("ghSync()") == "push"
    assert page_b.evaluate("ghSync()") == "merge"
    assert page_a.evaluate("ghSync()") == "pull"
    attendu = ["Pont fessier lent", "Étirement du piriforme", "Chat-vache", "Respiration"]
    assert sorted(noms(page_a)) == sorted(attendu), noms(page_a)
    assert sorted(noms(page_b)) == sorted(attendu), noms(page_b)
    print("Concurrent edits: OK")


def test_workout_is_never_interrupted(page_a, page_b, github):
    print("Testing sync waits for the end of a workout...")
    page_b.evaluate("""() => {
        db.exercices.find(e => e.id === 'e1').nom = 'Pont fessier';
        coachSaveDb();
    }""")
    assert page_b.evaluate("ghSync()") == "push"
    page_a.evaluate("localStorage.setItem('fitness_guided_pref', '0')")
    page_a.evaluate("startWorkout(db.plans.find(p => p.id === 'p1'))")
    expect(page_a.locator("#workout-screen")).to_be_visible()
    assert page_a.evaluate("ghSync()") == "skipped"
    assert "Pont fessier lent" in noms(page_a)
    page_a.evaluate("document.getElementById('workout-screen').style.display = 'none'")
    page_a.evaluate("clearActiveSession()")
    assert page_a.evaluate("ghSync()") == "pull"
    assert "Pont fessier" in noms(page_a)
    print("Workout not interrupted: OK")


def test_errors_and_disconnect(page, github):
    print("Testing errors and disconnect...")
    # Un fichier étranger n'est jamais écrasé
    bon = github.contenu
    github.contenu = b'{"autre": "chose"}'
    open_settings(page)
    page.locator("#btn-gh-sync").click()
    expect(page.locator("#error-container")).to_contain_text("n'est pas un carnet valide")
    expect(page.locator("#gh-status")).to_contain_text("n'est pas un carnet valide")
    assert github.contenu == b'{"autre": "chose"}'
    github.contenu = bon
    page.evaluate("hideError()")

    # Jeton révoqué
    page.evaluate("localStorage.setItem('fitness_github_token', 'perime')")
    page.locator("#btn-gh-sync").click()
    expect(page.locator("#error-container")).to_contain_text("jeton")
    page.evaluate("hideError()")

    page.once("dialog", lambda d: d.accept())
    page.locator("#btn-gh-disconnect").click()
    expect(page.locator("#gh-setup")).to_be_visible()
    assert page.evaluate("localStorage.getItem('fitness_github_token')") is None
    assert page.evaluate("ghSync()") is None
    assert len(noms(page)) == 4
    print("Errors and disconnect: OK")


if __name__ == "__main__":
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        github = FauxGitHub()
        page_a = page_b = None
        try:
            page_a = new_device(browser, github, errors, build_data())
            page_b = new_device(browser, github, errors, build_data([
                {"id": "custom_b", "nom": "Étirement du piriforme", "type": "secs", "series": 1,
                 "valeur": 30, "repos": 0, "description": "", "tags": "Hanches"}]))
            test_public_repo_refused(page_a, github)
            test_first_device_uploads(page_a, github)
            test_second_device_merges(page_b, github)
            test_changes_travel_both_ways(page_a, page_b, github)
            test_concurrent_edits_are_merged(page_a, page_b, github)
            test_workout_is_never_interrupted(page_a, page_b, github)
            test_errors_and_disconnect(page_a, github)
            reelles = [e for e in errors
                       if not any(b in e for b in CONSOLE_NOISE) and REFUS_SIMULES not in e]
            if reelles:
                raise AssertionError("Erreurs console : " + " | ".join(reelles))
            print("\n✅ All GitHub sync E2E tests completed successfully!")
        except Exception as e:
            print(f"\n❌ GitHub sync E2E tests failed: {e}")
            for page, nom in ((page_a, "a"), (page_b, "b")):
                try:
                    page.screenshot(path=f"e2e_github_{nom}_error.png", timeout=5000)
                except Exception:
                    pass
            exit(1)
        finally:
            browser.close()
