from playwright.sync_api import sync_playwright, expect

def verify_clear_button():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        page.on("console", lambda msg: print(f"CONSOLE: {msg.text}"))
        page.on("pageerror", lambda exc: print(f"PAGE ERROR: {exc}"))

        try:
            # Navigate to the test page
            page.goto("http://localhost:5173/test-search")

            # Wait for the page to load
            page.wait_for_selector("h1", timeout=5000)

            # Find the keywords input
            # Use get_by_role("textbox") to be specific to the input
            keywords_input = page.get_by_role("textbox", name="Keywords")

            # Check initial value is 'test keywords'
            expect(keywords_input).to_have_value("test keywords")

            # Check clear button is visible
            clear_button = page.get_by_role("button", name="Clear keywords")
            expect(clear_button).to_be_visible()

            # Click clear button
            clear_button.click()

            # Check input is cleared
            expect(keywords_input).to_have_value("")

            # Check clear button is gone
            expect(clear_button).not_to_be_visible()

            # Type something new
            keywords_input.fill("new query")

            # Check clear button is back
            expect(clear_button).to_be_visible()

            # Take a screenshot
            page.screenshot(path="verification/clear_button_verified.png")
            print("Verification passed!")

        except Exception as e:
            print(f"Verification failed: {e}")
            page.screenshot(path="verification/failure.png")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_clear_button()
