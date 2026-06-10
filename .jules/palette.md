## $(date +%Y-%m-%d) - SkeletonLoader Accessibility
**Learning:** For visual loading placeholders (like `SkeletonLoader` components using CSS animations), adding `role="status"` and an appropriate `aria-label` to the root element ensures the loading state is announced politely by screen readers, drastically improving accessibility without changing the visual presentation.
**Action:** Always verify that purely visual states (like skeleton loaders or spinners) have corresponding ARIA roles and labels to convey their meaning to assistive technologies.
