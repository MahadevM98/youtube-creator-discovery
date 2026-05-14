## 2024-05-15 - Improve accessibility of loading and empty states
**Learning:** Loading states (like SkeletonLoader) without `role="status"` and empty states with interactive elements missing `focus-visible` styles lead to poor screen reader and keyboard accessibility, which are common patterns when creating non-standard UI components.
**Action:** Always ensure placeholder/loading animations communicate state to assistive technologies, and explicit `type="button"` with keyboard navigation visual cues are used for actionable items.
