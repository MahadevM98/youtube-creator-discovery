## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2026-04-09 - [XSS via dangerouslySetInnerHTML]
**Vulnerability:** XSS in BlogPost.tsx rendering raw content.
**Learning:** Using `dangerouslySetInnerHTML` with raw data (even internal programmatic data) can lead to XSS if content is ever compromised or modified. Sanitization provides defense-in-depth.
**Prevention:** Wrap all `dangerouslySetInnerHTML` inputs with `DOMPurify.sanitize()`.
