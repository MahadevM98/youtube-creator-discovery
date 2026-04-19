## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [React dangerouslySetInnerHTML XSS]
**Vulnerability:** Unsanitized use of `dangerouslySetInnerHTML` when rendering blog posts.
**Learning:** `dangerouslySetInnerHTML` directly executes embedded scripts if the source data (e.g., blog post content) is compromised or malicious. The application was trusting raw content without sanitization.
**Prevention:** Always sanitize dynamic HTML content using an established library like `DOMPurify` before injecting it into the DOM via `dangerouslySetInnerHTML`.
