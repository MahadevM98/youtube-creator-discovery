## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [XSS in Blog Post Rendering]
**Vulnerability:** The application was directly rendering user-controlled blog post content into the DOM using React's `dangerouslySetInnerHTML` without any sanitization in `src/pages/BlogPost.tsx`. This created a critical Stored Cross-Site Scripting (XSS) vulnerability.
**Learning:** `dangerouslySetInnerHTML` inherently bypassed React's built-in escaping. When rendering dynamic HTML content (like markdown or rich text), it must always be passed through a dedicated HTML sanitizer.
**Prevention:** Always use a robust HTML sanitizer like `DOMPurify` to clean HTML strings before rendering them with `dangerouslySetInnerHTML`. Ensure the sanitization configuration allows necessary elements (e.g., `iframe` for YouTube embeds) while stripping out dangerous tags like `<script>`.
