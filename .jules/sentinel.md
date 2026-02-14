## 2025-05-15 - [YouTube Service Resilience]
**Vulnerability:** Missing timeout on external API calls (YouTube Data API).
**Learning:** `fetch` does not have a default timeout. If the API hangs, the application can hang indefinitely, leading to resource exhaustion (DoS).
**Prevention:** Always wrap external API calls with `AbortController` and a timeout (e.g., 10s).

## 2025-05-16 - [Fetch Body Timeout]
**Vulnerability:** `fetch` promise resolves when headers are received, potentially leaving the body read (e.g., `response.json()`) to hang indefinitely if the timeout is cleared immediately after `fetch`.
**Learning:** Network timeouts must encompass the entire request lifecycle, including the body read.
**Prevention:** Defer `clearTimeout` until after the response body has been fully consumed.
