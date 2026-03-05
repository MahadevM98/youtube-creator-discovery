## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-15 - [CSV Injection Completeness]
**Vulnerability:** Incomplete CSV injection sanitization.
**Learning:** `sanitizeForCsv` only blocked `=`, `+`, `-`, `@`, but missed `\t` (Tab) and `\r` (Carriage Return) which can also trigger formula execution in some spreadsheet software (OWASP recommendation).
**Prevention:** Ensure CSV sanitization regex includes all dangerous starting characters: `/^[=+\-@\t\r]/`.
## 2024-03-01 - [Reverse Tabnabbing and Type Safety]
**Vulnerability:** External links opened in new tabs (`target="_blank"`) without `rel="noopener noreferrer"`. Various functions implicitly allowed `any` types that bypassed TypeScripts compiler checking.
**Learning:** Found scattered instances lacking `noopener` which leaves components open to reverse tabnabbing attacks on certain legacy browsers. In tests and some service code, explicitly dropping out of the type system with `any` causes type safety vulnerabilities where malformed data could be passed around.
**Prevention:** Ensure new `target="_blank"` components have `rel="noopener noreferrer"`. Stop using `any` and explicitly declare typed interfaces or use `unknown` accompanied with type-checking or assertions.
