## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [XSS via dangerouslySetInnerHTML]
**Vulnerability:** Cross-Site Scripting (XSS) via `dangerouslySetInnerHTML` in `BlogPost.tsx` missing content sanitization.
**Learning:** React's `dangerouslySetInnerHTML` requires explicit sanitization when rendering user-supplied or external HTML content. Without it, malicious scripts can execute within the application context.
**Prevention:** Always sanitize HTML content passed to `dangerouslySetInnerHTML` using a library like DOMPurify (`DOMPurify.sanitize(htmlString)`).
