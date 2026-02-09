from playwright.sync_api import sync_playwright, expect

def test_counter(page):
    page.on("console", lambda msg: print(f"Console: {msg.text}"))
    page.on("pageerror", lambda err: print(f"PageError: {err}"))

    print("Navigating...")
    try:
        response = page.goto("http://localhost:5173/test-search", wait_until="networkidle", timeout=20000)
        print(f"Page loaded: {response.status}")
    except Exception as e:
        print(f"Navigation failed: {e}")
        return

    # Check for input
    print("Waiting for input...")
    try:
        # Increase timeout
        input_field = page.locator("#keywords").first
        input_field.wait_for(timeout=10000)
        print("Input found.")

        input_field.fill("Hello")

        print("Checking counter...")
        expect(page.get_by_text("5/100")).to_be_visible()
        print("Counter visible: 5/100")

        input_field.fill("Hello World")
        expect(page.get_by_text("11/100")).to_be_visible()
        print("Counter visible: 11/100")

        page.screenshot(path="verification/counter.png")
        print("Screenshot saved")

    except Exception as e:
        print(f"Error during interaction: {e}")
        page.screenshot(path="verification/error.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            test_counter(page)
        finally:
            browser.close()
