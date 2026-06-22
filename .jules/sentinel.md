## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2026-06-22 - [DOMPurify Iframe Preservation]
**Vulnerability:** XSS via `dangerouslySetInnerHTML` in blog post rendering.
**Learning:** By default, DOMPurify strips `<iframe>` tags, which breaks embedded content like YouTube videos. `dompurify` >= 3.0 has native type definitions, so installing `@types/dompurify` is not needed.
**Prevention:** Always configure DOMPurify with `{ ADD_TAGS: ['iframe'], ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'scrolling'] }` when safely rendering content that contains legitimate embeds.
