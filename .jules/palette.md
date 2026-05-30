
## 2024-05-30 - EmptyState Recovery Button Focus & Accessibility
**Learning:** Empty states with actionable recovery paths (like "Clear all filters") must be fully accessible since users rely on them heavily when they hit dead ends.
**Action:** Always ensure that recovery actions in empty states or placeholder components have explicit `focus-visible` styles (`focus-visible:ring-2 focus-visible:ring-offset-2`), `type="button"` to prevent accidental form submissions, and descriptive `aria-label`s to support keyboard navigation and accessibility.
