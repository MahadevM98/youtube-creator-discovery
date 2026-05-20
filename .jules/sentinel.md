## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-20 - [Blog Post XSS Prevention]
**Vulnerability:** XSS vulnerability in blog post rendering.
**Learning:** `dangerouslySetInnerHTML` was used without any sanitization in `BlogPost.tsx` for blog content. While blog content might be controlled by developers currently, it's a critical pattern to enforce sanitization everywhere this prop is used to prevent future content from executing arbitrary JS.
**Prevention:** Always use a standard library like `DOMPurify` to sanitize HTML content before passing it to `dangerouslySetInnerHTML`.
