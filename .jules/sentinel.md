## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.
## 2026-04-26 - [XSS via safely bypassing dangerouslySetInnerHTML]
**Vulnerability:** XSS vulnerability through direct injection of unsanitized HTML via `dangerouslySetInnerHTML`.
**Learning:** In React, passing raw HTML straight to `dangerouslySetInnerHTML` is extremely dangerous. Even if the data comes from a local static file today, it's a critical flaw if that data source changes or user input is ever incorporated.
**Prevention:** Always use a sanitization library like `DOMPurify` before passing content to `dangerouslySetInnerHTML`. Configure DOMPurify specifically to allow needed safe tags like `<iframe>` if video embedding is required.
