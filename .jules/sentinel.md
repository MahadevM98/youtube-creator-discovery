## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2026-05-13 - [Blog XSS Vulnerability]
**Vulnerability:** XSS vulnerability in blog post rendering via `dangerouslySetInnerHTML`.
**Learning:** React's `dangerouslySetInnerHTML` bypasses standard escaping. When rendering rich text or external content (like blog posts), failing to sanitize it opens the app to Stored or Reflected XSS.
**Prevention:** Always wrap content passed to `dangerouslySetInnerHTML` with `DOMPurify.sanitize()`. For pages requiring embedded media, configure DOMPurify to explicitly allow `iframe` tags and their necessary attributes (`allow`, `allowfullscreen`, `frameborder`, `scrolling`).
