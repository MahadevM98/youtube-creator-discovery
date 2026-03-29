## 2024-05-24 - DoS and Validation
**Vulnerability:** The application was not enforcing max lengths on inputs appropriately.
**Learning:** Text input length checks in React are an essential part of an application's defensive posture to prevent simple application-level DoS issues on the client and potentially the server.
**Prevention:** Always add sensible `maxLength` attributes to forms handling text input.
## 2024-05-24 - DoS and Validation (Update)
**Vulnerability:** The application was not enforcing max lengths on inputs appropriately.
**Learning:** Text input length checks (using `maxLength` for text and `max` for number inputs) in React are an essential part of an application's defensive posture to prevent simple application-level DoS issues on the client and potentially the server.
**Prevention:** Always add sensible `maxLength` and `max` attributes to forms handling text or number input.
