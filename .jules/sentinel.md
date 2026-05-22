## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.
## 2025-05-15 - [React XSS via dangerouslySetInnerHTML]
**Vulnerability:** Unsanitized HTML string rendered directly to DOM via `dangerouslySetInnerHTML`.
**Learning:** React's `dangerouslySetInnerHTML` does exactly what it says and will not sanitize raw HTML inputs. If the source of the HTML is ever compromised or modified to include malicious scripts, it will lead to Stored XSS.
**Prevention:** Always use `DOMPurify.sanitize(content)` when rendering HTML. If rendering embedded content like YouTube videos, explicitly configure it to allow `iframe` tags and their necessary attributes (e.g., `{ ADD_TAGS: ['iframe'], ADD_ATTR: ['allow', 'allowfullscreen'] }`).
