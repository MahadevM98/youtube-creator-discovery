## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.
## 2025-05-15 - [DOMPurify Types]
**Vulnerability:** Unnecessary `@types/dompurify` causing warnings/stubs.
**Learning:** The `dompurify` package natively provides its own type definitions starting from version 3.0. Adding `@types/dompurify` installs a deprecated stub and can cause package manager warnings and unexpected TS issues.
**Prevention:** Do not install `@types/dompurify` for `dompurify` versions >= 3.0.
