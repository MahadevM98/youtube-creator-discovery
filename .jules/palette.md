## 2024-06-17 - Added SkeletonLoader Accessibility
**Learning:** Skeleton loaders often omit screen reader context, causing them to be invisible or read confusingly. Using `role="status"` on structural loader elements correctly informs assistive technologies.
**Action:** Always add `role="status"` and `aria-label` to custom loading skeleton elements in this component library.
