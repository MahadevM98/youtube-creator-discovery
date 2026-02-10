from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        # Listen for console messages
        page.on("console", lambda msg: print(f"Browser Console: {msg.text}"))
        page.on("pageerror", lambda err: print(f"Browser Error: {err}"))

        try:
            page.goto("http://localhost:4173")

            # Verify CSP meta tag
            csp_meta = page.locator('meta[http-equiv="Content-Security-Policy"]')
            content = csp_meta.get_attribute("content")
            print(f"CSP Content: {content}")

            # Wait for app to load
            page.wait_for_selector("#root div", timeout=5000)

            page.screenshot(path="verification_csp_loaded.png")
            print("App loaded successfully!")
        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    run()
