## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [API Key Validation]
**Vulnerability:** Missing validation for Google API Keys allowing invalid or potentially malicious strings to be saved.
**Learning:** Even if the backend (Supabase) is secure, frontend validation is crucial for UX and preventing obviously bad data from entering the system. Google API keys have a strict format (starts with `AIza`, 39 chars, base64url safe).
**Prevention:** Implement strict format validation `validateGoogleApiKey` before saving keys.
