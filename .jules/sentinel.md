## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.
## 2025-05-15 - [XSS via dangerouslySetInnerHTML]\n**Vulnerability:** XSS vulnerability through unsanitized HTML rendered in `dangerouslySetInnerHTML`.\n**Learning:** In `src/pages/BlogPost.tsx`, the blog content was rendered directly using `dangerouslySetInnerHTML` without any sanitization. This is a common vector for Cross-Site Scripting (XSS) if the blog content comes from untrusted sources or is somehow manipulated.\n**Prevention:** Always wrap content passed to `dangerouslySetInnerHTML` with a sanitization library like `DOMPurify.sanitize()` to ensure malicious scripts are stripped out before rendering.
