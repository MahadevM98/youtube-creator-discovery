## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [Blog XSS Vulnerability]
**Vulnerability:** XSS via `dangerouslySetInnerHTML` in blog post rendering.
**Learning:** Even though blog posts are loaded from a local data file (`src/data/blogPosts.ts`), trusting content to `dangerouslySetInnerHTML` without sanitization creates a potential attack vector, especially if data sources expand in the future.
**Prevention:** Always use `DOMPurify.sanitize()` when rendering raw HTML in React using `dangerouslySetInnerHTML`.
