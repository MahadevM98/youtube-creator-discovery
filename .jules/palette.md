## $(date +%Y-%m-%d) - Accessible Skeleton Loaders
**Learning:** React components acting as visual loading placeholders (like `SkeletonLoader`) without text content need explicit `role="status"` and `aria-label` attributes to ensure screen readers announce the loading state to users.
**Action:** Always add `role="status"` and a descriptive `aria-label` to the root element of purely visual loading or skeleton components.
