## 2024-06-12 - SkeletonLoader Accessibility
**Learning:** For visual loading placeholders (like `SkeletonLoader` components using CSS animations), screen readers do not automatically announce their presence, potentially leaving users confused during async operations.
**Action:** Always add `role="status"` and an appropriate `aria-label` (e.g., `aria-label="Loading content"`) to the root element of skeleton loader components to ensure the loading state is announced by screen readers.
