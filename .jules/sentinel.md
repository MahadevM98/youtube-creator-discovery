## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2024-05-28 - XSS vulnerability in BlogPost.tsx via dangerouslySetInnerHTML
**Vulnerability:** The application was using `dangerouslySetInnerHTML` in `src/pages/BlogPost.tsx` to render raw blog post content without sanitization, creating a Cross-Site Scripting (XSS) vulnerability.
**Learning:** Even if blog posts currently originate from a trusted internal source (`src/data/blogPosts.ts`), dynamic rendering of raw HTML using `dangerouslySetInnerHTML` must always be sanitized as a defense-in-depth measure, especially since the architecture may later shift to fetch posts from an external headless CMS or database where content might be user-generated or compromised. By default, `DOMPurify.sanitize()` strips `<iframe>` tags, which breaks embedded videos. It must be explicitly configured to allow iframes and their required attributes.
**Prevention:** Always wrap `dangerouslySetInnerHTML` inputs with `DOMPurify.sanitize(content)`. If iframes are necessary, use `DOMPurify.sanitize(content, { ADD_TAGS: ['iframe'], ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'scrolling'] })`.
