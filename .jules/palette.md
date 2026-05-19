## 2024-05-19 - Screen reader support for SkeletonLoaders
**Learning:** Visual loading placeholders like SkeletonLoaders using CSS animations (e.g., `animate-pulse`) are completely invisible to screen readers unless specifically marked.
**Action:** Always add `role="status"` and an appropriate `aria-label` (e.g., `aria-label="Loading results"`) to the root element of SkeletonLoaders to ensure the loading state is announced by screen readers.
