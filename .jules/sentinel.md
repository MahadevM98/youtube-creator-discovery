# Sentinel's Journal

## 2025-02-12 - CSV Injection Vulnerability
**Vulnerability:** Detected CSV Injection (Formula Injection) vulnerability in the CSV export functionality. User-generated content (YouTube channel titles, descriptions) was directly exported to CSV without sanitization. If a channel name started with `=`, `+`, `-`, or `@`, Excel could execute it as a malicious formula.
**Learning:** `Papa.unparse` and standard CSV libraries do not automatically sanitize for formula injection, as they focus on CSV format validity (quoting delimiters), not Excel security.
**Prevention:** Always sanitize data exported to CSV/Excel by prepending a single quote `'` to fields starting with dangerous characters (`=`, `+`, `-`, `@`). Created `sanitizeForCsv` helper to enforce this.

## 2025-02-12 - Input Length Validation
**Vulnerability:** User input fields (Login, Dashboard) lacked `maxLength` attributes, allowing potentially unbounded input which could lead to DoS or database truncation errors.
**Learning:** React/HTML inputs do not enforce length limits by default.
**Prevention:** Enforce `maxLength` on all user inputs: 100 for names, 254 for emails, 128 for passwords.
