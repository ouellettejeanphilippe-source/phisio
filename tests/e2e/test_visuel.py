"""
Tests E2E du visuel de l'exercice pendant la séance (photos, vidéo).
YouTube est simulé : le test ne dépend pas du réseau.
"""
import base64
import re
from playwright.sync_api import sync_playwright, expect

BASE_URL = "http://localhost:8000/index.html"
CONSOLE_NOISE = ("favicon", "fonts.googleapis", "ERR_FAILED", "navigator.vibrate")
PIXEL = base64.b64decode("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7")
DATA = {
    "exercices": [
        {"id": "a", "nom": "Huit de l'infini", "type": "reps", "series": 1, "valeur": 5, "repos": 0, "description": "A", "tags": ""},
        {"id": "b", "nom": "Exercice maison", "type": "reps", "series": 1, "valeur": 5, "repos": 0, "description": "B", "tags": ""},
        {"id": "c", "nom": "Bird Dog", "type": "reps", "series": 1, "valeur": 5, "repos": 0, "description": "C", "tags": "",
         "image": "https://i.ytimg.com/perso.jpg"},
    ],
    "plans": [{"id": "p", "nom": "Visuels", "description": "", "goal": 1, "exercices_ids": ["a", "b", "c"]}],
}


def start(page, guided="1"):
    page.goto(BASE_URL)
    page.evaluate("""([d, g]) => { localStorage.clear(); localStorage.setItem('fitness_data', JSON.stringify(d));
        localStorage.setItem('fitness_seed_version', '99'); localStorage.setItem('fitness_voice_pref', '0');
        localStorage.setItem('fitness_guided_pref', g); }""", [DATA, guided])
    page.reload()
    page.get_by_role("button", name="Programmes", exact=True).click()
    page.locator("#plans-grid .plan-row", has_text="Visuels").click()
    page.locator("#btn-start-workout").click()


def test_guided(page):
    print("Testing visual in guided session...")
    start(page)
    zone = page.locator("#guided-visuel")
    expect(zone.locator("img")).to_have_count(3)
    expect(zone.locator("iframe")).to_have_count(0)
    zone.get_by_role("button", name="Vidéo").click()
    expect(zone.locator("iframe")).to_have_attribute("src", re.compile("embed/EFr8S-4UGU8.*mute=1"))

    expect(zone.locator(".visuel-credit")).to_have_attribute("href", "https://www.youtube.com/watch?v=EFr8S-4UGU8")

    # La vidéo n'est pas rechargée d'une étape à l'autre
    page.evaluate("document.querySelector('#guided-visuel iframe').dataset.temoin = '1'")
    page.locator("#guided-btn-skip").click()
    expect(page.locator("#guided-phase")).to_have_text("Répétition")
    expect(zone.locator("iframe")).to_have_attribute("data-temoin", "1")

    # Exercice sans visuel : rien, et l'anneau reprend sa place
    page.evaluate("guideFinishSet(null)")
    expect(page.locator("#guided-ex-name")).to_have_text("Exercice maison")
    expect(zone).to_be_hidden()

    # Le choix « Vidéo » est retenu ; l'image de l'utilisateur reste la photo
    page.evaluate("guideFinishSet(null)")
    expect(zone.locator("iframe")).to_have_count(1)
    zone.get_by_role("button", name="Photos").click()
    expect(zone.locator("img")).to_have_attribute("src", "https://i.ytimg.com/perso.jpg")
    zone.get_by_role("button", name="Vidéo").click()

    # Fin de séance : plus aucune vidéo ne joue
    page.evaluate("guideFinishSet(null)")
    expect(page.locator("#workout-end-view")).to_be_visible()
    expect(page.locator("#workout-screen iframe")).to_have_count(0)


def test_manual_and_offline(page, context):
    print("Testing visual in manual mode and without network...")
    start(page, "0")
    expect(page.locator("#workout-ex-img-container img")).to_have_count(3)
    context.unroute("https://i.ytimg.com/**")
    context.route("https://i.ytimg.com/**", lambda r: r.abort())
    start(page)
    expect(page.locator("#guided-ex-name")).to_have_text("Huit de l'infini")
    expect(page.locator("#guided-visuel")).to_be_hidden()


if __name__ == "__main__":
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 390, "height": 844}, service_workers="block")
        context.route(re.compile(r"https://fonts\."), lambda r: r.abort())
        context.route("https://i.ytimg.com/**", lambda r: r.fulfill(body=PIXEL, content_type="image/gif"))
        context.route("https://www.youtube-nocookie.com/**", lambda r: r.fulfill(body="ok", content_type="text/html"))
        page = context.new_page()
        page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        try:
            test_guided(page)
            test_manual_and_offline(page, context)
            reelles = [e for e in errors if not any(b in e for b in CONSOLE_NOISE)]
            assert not reelles, reelles
            print("✅ Visuel E2E tests completed successfully!")
        except Exception as e:
            print(f"❌ Visuel E2E tests failed: {e}")
            exit(1)
        finally:
            context.close()
            browser.close()
