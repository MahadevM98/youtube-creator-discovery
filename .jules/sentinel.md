## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [XSS via dangerouslySetInnerHTML]
**Vulnerability:** XSS vulnerability through unsanitized input rendered using `dangerouslySetInnerHTML`.
**Learning:** `BlogPost.tsx` rendered the `post.content` without sanitization, meaning that if an attacker were to inject malicious HTML into the post, it would be executed in the victim's browser.
**Prevention:** Always sanitize input passed to `dangerouslySetInnerHTML` using `DOMPurify.sanitize()` or a similar library.
