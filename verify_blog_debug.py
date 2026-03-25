from playwright.sync_api import Page, expect, sync_playwright
import os
import time

def verify_feature(page: Page):
    page.goto("http://localhost:4173/blog/find-youtube-creators-2026", wait_until="networkidle")
    page.wait_for_timeout(5000)
    page.screenshot(path="verification_blog_debug.png")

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