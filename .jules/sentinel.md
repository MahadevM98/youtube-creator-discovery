## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [XSS Vulnerability in Blog Post Rendering]
**Vulnerability:** XSS vulnerability through `dangerouslySetInnerHTML`
**Learning:** Rendering markdown/HTML directly from a data file via `dangerouslySetInnerHTML={{ __html: post.content }}` creates a significant XSS risk if the blog post content contains malicious scripts, even if the content is "trusted" currently.
**Prevention:** Always wrap dynamically rendered HTML content passed to `dangerouslySetInnerHTML` with a sanitizer like `DOMPurify.sanitize(content)`.
