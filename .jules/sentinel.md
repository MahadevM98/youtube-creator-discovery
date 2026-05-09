## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [XSS via dangerouslySetInnerHTML]
**Vulnerability:** XSS vulnerability in BlogPost.tsx due to rendering raw blog content using `dangerouslySetInnerHTML={{ __html: post.content }}` without sanitization.
**Learning:** Even if content currently comes from a trusted local data source (`blogPosts.ts`), bypassing React's built-in XSS protections makes the application vulnerable if the data source ever changes (e.g. migrating to a CMS) or if local content is ever manipulated.
**Prevention:** Always sanitize raw HTML using `DOMPurify.sanitize()` before passing it to `dangerouslySetInnerHTML`. If rendering embedded content like YouTube videos, configure `DOMPurify` to explicitly allow `iframe` tags and their required attributes.
