## 2024-05-25 - SkeletonLoader Accessibility
**Learning:** React CSS animations (like `.animate-pulse`) for loading states are entirely invisible to screen readers unless explicitly marked with `role="status"` and a descriptive `aria-label`.
**Action:** Always verify that purely visual feedback mechanisms (like skeleton loaders) include semantic HTML roles to support visually impaired users relying on assistive technologies.
