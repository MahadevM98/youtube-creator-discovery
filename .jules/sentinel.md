## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.

## 2025-05-15 - [API Key Plaintext Storage & Validation]
**Vulnerability:** YouTube API Keys stored in plaintext in Supabase  table and lacked format validation.
**Learning:** The application allowed saving arbitrary strings as API keys, leading to potential service failures. Storing sensitive keys in plaintext increases impact if the database is compromised.
**Prevention:** always validate strict formats for known secret types (like Google API keys) on input. Consider encrypting stored secrets at rest.

## 2025-05-15 - [API Key Plaintext Storage & Validation]
**Vulnerability:** YouTube API Keys stored in plaintext in Supabase api_keys table and lacked format validation.
**Learning:** The application allowed saving arbitrary strings as API keys, leading to potential service failures. Storing sensitive keys in plaintext increases impact if the database is compromised.
**Prevention:** always validate strict formats for known secret types (like Google API keys) on input. Consider encrypting stored secrets at rest.
