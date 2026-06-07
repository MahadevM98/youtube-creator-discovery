## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2024-05-24 - [HIGH] XSS Vulnerability via dangerouslySetInnerHTML in Blog Posts
**Vulnerability:** The `dangerouslySetInnerHTML` prop was used in `src/pages/BlogPost.tsx` to render `post.content` from a data array without any HTML sanitization.
**Learning:** Even when content is seemingly statically defined in local arrays, directly rendering unsanitized HTML is a major security flaw. If the data source changes (e.g. loading from a CMS or user input later), it becomes an immediate XSS vulnerability.
**Prevention:** Always use a robust HTML sanitizer like `DOMPurify` before injecting any string containing HTML into the DOM via `dangerouslySetInnerHTML`.
