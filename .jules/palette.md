
## 2024-05-01 - Empty State Recovery Accessibility
**Learning:** Recovery actions in Empty State components (like 'Clear filters') were missing explicit focus states and type attributes, leading to poor keyboard navigation and potential accidental form submissions when used within wider contexts.
**Action:** Always ensure recovery actions in placeholder components have explicit `focus-visible` styles, `type="button"`, and descriptive `aria-label`s to support robust keyboard accessibility.
