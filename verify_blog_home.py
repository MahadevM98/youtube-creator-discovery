from playwright.sync_api import Page, expect, sync_playwright
import os
import time

def verify_feature(page: Page):
    print("Navigating...")
    response = page.goto("http://localhost:4173/blog", wait_until="networkidle")
    print(f"Status: {response.status if response else 'None'}")
    page.wait_for_timeout(2000)
    page.screenshot(path="verification_blog_home.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context()
        page = context.new_page()
        try:
            verify_feature(page)
        finally:
            context.close()
            browser.close()