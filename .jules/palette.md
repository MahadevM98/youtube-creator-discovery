
## 2024-05-18 - Added loading status announcement to SkeletonLoader
**Learning:** Skeleton loader components that provide visual feedback during async operations must have a semantic `role="status"` and a descriptive `aria-label` (e.g., "Loading results") on their root element. This ensures that screen readers announce the loading state to users who cannot see the visual pulse animations.
**Action:** Always add `role="status"` and `aria-label` to root elements of visual loading placeholders (like SkeletonLoader) to make asynchronous loading accessible.
