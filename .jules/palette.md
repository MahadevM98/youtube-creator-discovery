## 2024-05-24 - Empty State Action Accessibility
**Learning:** Recovery actions in empty states are often missed in keyboard navigation testing because they only appear dynamically when searches fail. Without explicit `focus-visible` styles and `type="button"`, they can cause accidental form submissions and poor keyboard usability.
**Action:** Always ensure recovery buttons in conditional components like EmptyState have explicit focus rings, `type="button"`, and descriptive ARIA labels to provide clear keyboard and screen reader accessibility.
