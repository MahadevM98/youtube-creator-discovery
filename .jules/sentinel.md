## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2026-04-20 - [XSS via dangerouslySetInnerHTML]
**Vulnerability:** XSS vulnerability through unsanitized input to dangerouslySetInnerHTML in React.
**Learning:** When rendering raw HTML in React, even if the source seems safe initially (e.g. static data files), it must always be sanitized to prevent XSS if the data source becomes dynamic or is compromised.
**Prevention:** Always use a sanitization library like DOMPurify when using dangerouslySetInnerHTML. Specifically, `dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(data) }}`.
