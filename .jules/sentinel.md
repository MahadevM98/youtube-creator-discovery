## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-21 - [XSS Prevention in React]
**Vulnerability:** XSS vulnerability when rendering blog post content.
**Learning:** Passing unsanitized HTML directly to `dangerouslySetInnerHTML` in React components (like `BlogPost.tsx`) opens up the application to Cross-Site Scripting (XSS) attacks if the data source is compromised.
**Prevention:** Always sanitize HTML content using an industry-standard library like `DOMPurify` before rendering it with `dangerouslySetInnerHTML`. Ensure required embedded features like `iframe`s are explicitly allowed.
