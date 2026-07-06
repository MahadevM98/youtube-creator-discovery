## 2024-05-28 - Accessibility for CSS Loading Animations
**Learning:** CSS animation-based loading placeholders (like Skeleton loaders) create visual feedback but remain completely silent to screen readers, causing a disconnected experience for visually impaired users.
**Action:** Always add `role="status"` and an appropriate `aria-label` (e.g., "Loading content...") to the root element of loading placeholders.
