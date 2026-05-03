## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [XSS via dangerouslySetInnerHTML]
**Vulnerability:** XSS vulnerability in `src/pages/BlogPost.tsx` due to rendering raw blog content with `dangerouslySetInnerHTML` without prior sanitization.
**Learning:** Even if blog content is currently static, using `dangerouslySetInnerHTML` without a sanitizer creates a potential XSS vector if data sources change (e.g. from an API or CMS).
**Prevention:** Always wrap HTML content passed to `dangerouslySetInnerHTML` with `DOMPurify.sanitize()`. Ensure necessary tags like `iframe` are explicitly allowed using `{ ADD_TAGS: ['iframe'], ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'scrolling'] }` if embedded media is expected.
