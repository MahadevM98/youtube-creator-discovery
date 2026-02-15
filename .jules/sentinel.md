## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2026-05-15 - [CSV Injection Protection]
**Vulnerability:** `sanitizeForCsv` missed escaping for strings starting with Tab (`\t`) and Carriage Return (`\r`).
**Learning:** OWASP recommendations for CSV Injection include escaping control characters that can be used to bypass simple filters or break cell contexts.
**Prevention:** Use a comprehensive regex `/^[=+\-@\t\r]/` to escape all potential triggers.
