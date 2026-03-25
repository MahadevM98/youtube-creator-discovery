from playwright.sync_api import Page, expect, sync_playwright
import os
import time

def verify_feature(page: Page):
    page.goto("http://localhost:4173/blog/find-youtube-creators-2026", wait_until="networkidle")
    page.wait_for_timeout(1000)

    # We should see the title
    expect(page.locator("h1")).to_contain_text("How to Find the Perfect YouTube Creators for Your Brand in 2026", timeout=10000)
    page.wait_for_timeout(500)

    # And verify the content is rendered properly without raw HTML tags.
    expect(page.locator(".blog-content")).to_be_visible()
    content_text = page.locator(".blog-content").inner_text()

    # Check if the content is sanitized correctly (not showing raw <h2> tags)
    assert "<h2>" not in content_text, "Found raw <h2> tag in content, rendering failed"

    page.screenshot(path="verification_blog.png")
    page.wait_for_timeout(1000)

if __name__ == "__main__":
    os.makedirs("/app/verification/video", exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(record_video_dir="/app/verification/video")
        page = context.new_page()
        try:
            verify_feature(page)
        finally:
            context.close()
            browser.close()