## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2026-06-12 - [XSS via dangerouslySetInnerHTML]
**Vulnerability:** XSS vulnerability in BlogPost.tsx due to unsanitized dangerouslySetInnerHTML.
**Learning:** Hardcoded blog posts or dynamically generated content using HTML markup rendered with dangerouslySetInnerHTML is a common vector for Cross-Site Scripting (XSS). Even if content is assumed "safe" (e.g. from internal data source), defense-in-depth requires sanitization.
**Prevention:** Always use a well-maintained sanitizer like DOMPurify before dangerouslySetInnerHTML. Configure DOMPurify to allow necessary safe tags and attributes (e.g., iframes for YouTube embeds) while stripping malicious scripts.
