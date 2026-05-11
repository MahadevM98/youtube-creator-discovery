## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.
## 2026-05-11 - [DOMPurify XSS Protection]
**Vulnerability:** XSS vulnerability in BlogPost.tsx via dangerouslySetInnerHTML.
**Learning:** Raw HTML from data sources was being rendered directly using dangerouslySetInnerHTML without sanitization, allowing potential XSS if the data source was compromised or contained malicious payloads.
**Prevention:** Always use DOMPurify.sanitize() when using dangerouslySetInnerHTML, and explicitly configure it to allow safe embedded content like iframes if required by the application.
