## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [Blog Post XSS Vulnerability]
**Vulnerability:** Cross-Site Scripting (XSS) via unsanitized `dangerouslySetInnerHTML`.
**Learning:** Rendering rich text (like blog posts) using `dangerouslySetInnerHTML` without proper sanitization can allow arbitrary script execution if the content is ever compromised or user-generated in the future.
**Prevention:** Always sanitize raw HTML using `DOMPurify.sanitize()` before passing it to `dangerouslySetInnerHTML`.
