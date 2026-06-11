
## 2025-06-11 - Accessible Loading States in Animated Components
**Learning:** Animated CSS loading components (like skeleton loaders) often lack semantic meaning to screen readers by default. While they visually convey loading state to sighted users via `animate-pulse` classes, screen readers may ignore them completely or read out meaningless empty divs if they are not explicitly marked.
**Action:** When creating visual loading placeholders (like SkeletonLoader), always add `role="status"` and an appropriate `aria-label="Loading content"` (or similar) to the root element to ensure the loading state is announced by screen readers.
