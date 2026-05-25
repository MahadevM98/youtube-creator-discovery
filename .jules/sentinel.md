## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2024-05-25 - XSS in BlogPost via dangerouslySetInnerHTML
**Vulnerability:** The BlogPost component was passing unsanitized blog post content directly to `dangerouslySetInnerHTML`.
**Learning:** By default, DOMPurify strips iframe tags. Since blog posts might contain embedded YouTube videos, we must explicitly allow them when sanitizing to prevent breaking the content layout while still protecting against XSS.
**Prevention:** Always use `DOMPurify.sanitize()` with `{ ADD_TAGS: ['iframe'], ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'scrolling'] }` when rendering HTML content that may contain valid iframes.
