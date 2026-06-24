## 2024-06-24 - Accessibility labels for skeleton loaders
**Learning:** React CSS animations acting as loading states (like skeleton loaders) must explicitly communicate their intent to screen readers to prevent confusing silence during asynchronous operations.
**Action:** Always add `role="status"` and a descriptive `aria-label` (e.g., "Loading content") to the root element of skeleton loader components.
