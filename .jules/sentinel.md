## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2026-03-30 - [DOMPurify Sanitization in dangerouslySetInnerHTML]
**Vulnerability:** XSS vulnerability through unsanitized use of `dangerouslySetInnerHTML`.
**Learning:** React's `dangerouslySetInnerHTML` passes raw HTML directly to the DOM, which can be easily exploited for XSS if the content contains malicious scripts (like `<script>` tags, or `<img onerror=...>`).
**Prevention:** Always wrap variables passed to `dangerouslySetInnerHTML` with `DOMPurify.sanitize(content)` to clean out malicious code.
