## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.
## 2026-03-18 - [XSS Vulnerability in Blog]
**Vulnerability:** `dangerouslySetInnerHTML` used without sanitization in `src/pages/BlogPost.tsx` for rendering blog post content.
**Learning:** This could allow an attacker to inject malicious scripts (XSS) if blog content ever originates from an untrusted source or is compromised. It also didn't have `@types/dompurify` properly installed for `pnpm build`.
**Prevention:** Always wrap content rendered with `dangerouslySetInnerHTML` using a sanitizer like `DOMPurify.sanitize()`, and ensure type definitions are added if building with strict TypeScript.
