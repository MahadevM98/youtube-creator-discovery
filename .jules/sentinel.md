## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [Blog Post XSS Prevention]
**Vulnerability:** XSS vulnerability through `dangerouslySetInnerHTML` in `src/pages/BlogPost.tsx` displaying unsanitized post content.
**Learning:** `dangerouslySetInnerHTML` renders raw HTML and exposes the app to XSS if the content isn't explicitly trusted or sanitized.
**Prevention:** Always sanitize dynamically rendered HTML content using `DOMPurify.sanitize()`. If iframes are needed for embedded content, explicitly allow them using the configuration: `{ ADD_TAGS: ['iframe'], ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'scrolling'] }`.
