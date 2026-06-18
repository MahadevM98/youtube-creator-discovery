
## 2024-05-18 - SkeletonLoader Accessibility
**Learning:** Visual loading states like SkeletonLoader use CSS animations (`animate-pulse`) but are completely invisible to screen readers, causing a confusing silent state during async operations.
**Action:** Always add `role="status"` and a descriptive `aria-label` to the root element of purely visual loading components to ensure assistive technologies announce the loading state.
