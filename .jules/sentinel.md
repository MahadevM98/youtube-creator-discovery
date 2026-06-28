## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [XSS via CMS Content]
**Vulnerability:** Unsanitized HTML rendering via `dangerouslySetInnerHTML`.
**Learning:** Even content sourced internally (like hardcoded blog posts or a CMS) must be treated as untrusted and strictly sanitized, as it may contain malicious scripts (XSS).
**Prevention:** Always use an HTML sanitizer like `dompurify` when rendering HTML strings via `dangerouslySetInnerHTML`, ensuring configuration allows necessary embedded content (e.g., iframes for videos).
