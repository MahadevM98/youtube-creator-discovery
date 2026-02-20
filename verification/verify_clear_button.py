from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context(
        viewport={'width': 1280, 'height': 800}
    )
    page = context.new_page()

    try:
        # 1. Navigate to the dashboard (now public)
        print("Navigating to http://localhost:5173/dashboard...")
        page.goto("http://localhost:5173/dashboard")

        # Wait for something specific
        page.wait_for_selector("h2", timeout=10000)

        # 2. Find the Countries MultiSelect
        print("Locating Countries MultiSelect...")

        combobox = page.get_by_role("combobox", name="Countries")

        if combobox.count() == 0:
             print("Could not find combobox by name 'Countries'.")
             any_country = page.get_by_text("Any Country", exact=True)
             if any_country.count() > 0:
                 print("Found 'Any Country' text.")
                 countries_input = any_country.locator("xpath=ancestor::div[@role='combobox']")
             else:
                 raise Exception("Could not find Countries input")
        else:
             countries_input = combobox.first

        # 3. Open the dropdown
        print("Opening dropdown...")
        countries_input.click()

        # Wait for listbox
        page.wait_for_selector("div[role='listbox']", state="visible")

        # 4. Select United States
        print("Selecting United States...")
        page.get_by_role("option", name="United States", exact=True).click()

        # Wait for animation
        page.wait_for_timeout(500)

        # Close dropdown (click outside - e.g. on body)
        print("Closing dropdown...")
        page.mouse.click(0, 0)

        # Verify Clear button
        print("Verifying Clear All button...")
        # The button has aria-label="Clear all selections"
        clear_button = page.get_by_label("Clear all selections")

        # Wait for it to be visible
        clear_button.wait_for(state="visible", timeout=2000)

        print("Taking screenshot with clear button...")
        page.screenshot(path="verification/multiselect_with_clear_button.png")

        # Click it
        print("Clicking clear button...")
        clear_button.click()

        # Verify gone
        print("Verifying clear button gone...")
        try:
            clear_button.wait_for(state="hidden", timeout=2000)
            print("Clear button is hidden.")
        except:
             print("Clear button is STILL visible.")
             page.screenshot(path="verification/failure_still_visible.png")
             raise

        print("Taking final screenshot...")
        page.screenshot(path="verification/multiselect_cleared.png")

    except Exception as e:
        print(f"Error: {e}")
        page.screenshot(path="verification/error.png")
    finally:
        browser.close()

with sync_playwright() as playwright:
    run(playwright)
