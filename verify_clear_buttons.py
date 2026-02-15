from playwright.sync_api import sync_playwright

def test_clear_buttons():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Listen to console messages
        page.on("console", lambda msg: print(f"Browser Console: {msg.text}"))
        page.on("pageerror", lambda err: print(f"Browser Page Error: {err}"))

        print("Navigating to test page...")
        page.goto("http://localhost:5173/test-search", wait_until="networkidle")

        # Take a screenshot to see what's loaded
        page.screenshot(path="debug_page_load.png")
        print("Captured debug_page_load.png")

        # Check for any text on the page
        if "Min Subs" not in page.content():
            print("Error: 'Min Subs' text not found in page content.")
            # print(page.content())

        # Wait for inputs to be visible
        print("Waiting for Min Subs input...")
        min_subs_input = page.get_by_label("Min Subs")
        min_subs_input.wait_for()

        # Fill in values
        min_subs_input.fill("1000")

        # ... rest of the script ...
        max_subs_input = page.get_by_label("Max Subs")
        max_subs_input.fill("50000")

        # Check if clear buttons appear
        clear_min = page.get_by_label("Clear min subs")
        if not clear_min.is_visible():
            print("Error: Clear min subs button not visible")

        # Take screenshot of filled state
        page.screenshot(path="verification_filled.png")
        print("Screenshot verification_filled.png created")

        # Click clear min subs
        clear_min.click()

        # Verify min subs is empty
        # wait a bit for react state update
        page.wait_for_timeout(500)

        val = min_subs_input.input_value()
        if val != "":
             print(f"Error: Min subs not cleared. Value: '{val}'")
        else:
             print("Min subs cleared successfully")

        # Take screenshot of cleared state
        page.screenshot(path="verification_cleared.png")
        print("Screenshot verification_cleared.png created")

        browser.close()

if __name__ == "__main__":
    test_clear_buttons()
