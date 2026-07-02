## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2024-07-02 - [XSS via dangerouslySetInnerHTML]
**Vulnerability:** Rendering unsanitized HTML in `src/pages/BlogPost.tsx` via `dangerouslySetInnerHTML`.
**Learning:** Using `dangerouslySetInnerHTML` with unsanitized content (e.g. from a CMS, database, or API) introduces a high-severity Cross-Site Scripting (XSS) risk.
**Prevention:** Always sanitize any dynamic HTML content before rendering it in React. Use a trusted library like `DOMPurify` to sanitize HTML content.
