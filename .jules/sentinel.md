## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2026-04-18 - [Cross-Site Scripting (XSS) via dangerouslySetInnerHTML]
**Vulnerability:** Unsanitized rendering of blog post content using `dangerouslySetInnerHTML`.
**Learning:** Rendering raw HTML using `dangerouslySetInnerHTML` without proper sanitization can expose the application to Cross-Site Scripting (XSS) attacks. Malicious scripts embedded in the content could be executed in the user's browser.
**Prevention:** Always sanitize content rendered via `dangerouslySetInnerHTML` using `DOMPurify.sanitize()`.
