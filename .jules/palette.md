## 2024-05-24 - SkeletonLoader Screen Reader Accessibility
**Learning:** Visual loading skeletons built with CSS animations (like `animate-pulse`) are completely invisible to screen readers unless explicitly marked. While sighted users see the loading state, assistive technologies will hear nothing, potentially causing confusion during network requests.
**Action:** Always add `role="status"` and a descriptive `aria-label` (e.g., "Loading content") to the root element of SkeletonLoader components to ensure state changes are announced properly.
