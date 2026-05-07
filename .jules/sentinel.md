## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [React dangerouslySetInnerHTML XSS]
**Vulnerability:** XSS vulnerability through raw HTML rendering.
**Learning:** `dangerouslySetInnerHTML` in `src/pages/BlogPost.tsx` was rendering raw blog content directly from the data source without sanitization. If the data source was ever compromised or accepted user input, it would execute malicious scripts in the user's browser.
**Prevention:** Always sanitize HTML content passed to `dangerouslySetInnerHTML` using a library like `DOMPurify.sanitize()`. When embedding necessary content like YouTube videos, explicitly configure `ADD_TAGS: ['iframe']` and required attributes.
