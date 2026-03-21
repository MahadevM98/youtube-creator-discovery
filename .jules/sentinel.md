## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2026-03-21 - [Raw HTML Injection]
**Vulnerability:** Unsanitized raw HTML rendering via `dangerouslySetInnerHTML`.
**Learning:** Using `dangerouslySetInnerHTML` with raw, unescaped HTML content creates an XSS vulnerability if the content is ever populated from dynamic or user-generated sources, even if it is currently hardcoded data.
**Prevention:** Always wrap content rendered in `dangerouslySetInnerHTML` with `DOMPurify.sanitize()` to strip malicious scripts and payloads.
