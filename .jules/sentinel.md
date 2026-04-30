## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2026-04-30 - [XSS in Blog Rendering]
**Vulnerability:** XSS via `dangerouslySetInnerHTML`.
**Learning:** React's `dangerouslySetInnerHTML` is unsafe when rendering content from an untrusted source or when an underlying vulnerability exists that allows HTML to be injected. The content of `BlogPost` was being rendered without sanitization.
**Prevention:** Use DOMPurify (`DOMPurify.sanitize()`) when rendering HTML via `dangerouslySetInnerHTML`. By default, DOMPurify strips iframes, but since blogs frequently use embedded videos, explicitly allowing iframes via `{ ADD_TAGS: ['iframe'] }` is required.
