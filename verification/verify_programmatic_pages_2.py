from playwright.sync_api import sync_playwright, expect

def verify_programmatic_seo_pages():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        # 1. Verify Country Page (Germany)
        print("Navigating to /creators/location/germany...")
        page.goto("http://localhost:5173/creators/location/germany")

        # Wait for React to mount
        page.wait_for_timeout(2000)

        # Expect the main heading to be correct
        header = page.get_by_role("heading", level=1)
        expect(header).to_contain_text("Find Top Germany")
        expect(header).to_contain_text("YouTube Creators")

        # Verify LIVE API text
        expect(page.get_by_text("Live API Data")).to_be_visible()
        expect(page.get_by_text("Searchable Channels")).to_be_visible()

        # Take screenshot
        page.screenshot(path="verification_2/country_page_v2.png")
        print("Screenshot saved to verification_2/country_page_v2.png")

        browser.close()

if __name__ == "__main__":
    verify_programmatic_seo_pages()
