## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [dangerouslySetInnerHTML Sanity]
**Vulnerability:** XSS vulnerability through `dangerouslySetInnerHTML` rendering unsanitized HTML in blog posts.
**Learning:** Even if HTML content originates from internal data files, rendering it via `dangerouslySetInnerHTML` without explicit runtime sanitization creates a critical XSS vector if that data source is ever modified to include user input or external CMS feeds.
**Prevention:** Always wrap variables passed to `dangerouslySetInnerHTML` with `DOMPurify.sanitize()`. Crucially, when embedded media (like YouTube) is expected, configure DOMPurify to preserve iframes (`{ ADD_TAGS: ['iframe'], ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'scrolling'] }`) to prevent the security fix from breaking site functionality.
