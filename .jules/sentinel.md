## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [XSS via dangerouslySetInnerHTML]
**Vulnerability:** XSS vulnerability through unsanitized HTML in `dangerouslySetInnerHTML`.
**Learning:** `dangerouslySetInnerHTML` allows raw HTML to be inserted into the DOM. Without sanitization, malicious scripts can be executed, leading to XSS attacks.
**Prevention:** Always use `dompurify` to sanitize HTML content before using it with `dangerouslySetInnerHTML`. Example: `dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(content) }}`.
