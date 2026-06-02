## 2024-05-18 - Added focus-visible and aria-labels to EmptyState reset button
**Learning:** Action buttons within empty states must have explicit `type="button"`, `aria-label`, and `focus-visible` styles to ensure full keyboard navigability and prevent accidental form submissions, especially when nested in components used throughout the application.
**Action:** When creating utility action buttons like reset or clear buttons, consistently add `type="button"`, clear focus styles, and descriptive ARIA labels.
