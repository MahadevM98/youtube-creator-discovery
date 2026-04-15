## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.
## 2025-05-15 - [Blog XSS Vulnerability]
**Vulnerability:** Raw HTML injection (XSS) in blog posts.
**Learning:** `dangerouslySetInnerHTML` was used to render `post.content` without any sanitization in `src/pages/BlogPost.tsx`. Even if data comes from local files currently, this creates a vector if blog content is ever loaded dynamically (e.g. from an API).
**Prevention:** Always use `DOMPurify.sanitize()` when rendering raw HTML in React using `dangerouslySetInnerHTML`. Note that `dompurify` >= 3.x includes its own TypeScript types, so `@types/dompurify` is not needed.
