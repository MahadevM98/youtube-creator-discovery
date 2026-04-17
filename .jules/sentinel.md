## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.
## 2025-05-15 - [XSS vulnerability in React dangerouslySetInnerHTML]
**Vulnerability:** XSS vulnerability through usage of `dangerouslySetInnerHTML`.
**Learning:** `dangerouslySetInnerHTML` directly passes HTML to the DOM. Even if the current content seems static, dynamic future features (like comments or DB-stored posts) can exploit this if not sanitized.
**Prevention:** Always use `DOMPurify.sanitize()` or a similar robust library when using `dangerouslySetInnerHTML` to sanitize potentially unsafe HTML and prevent XSS.
