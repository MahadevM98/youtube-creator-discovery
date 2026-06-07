## 2025-06-07 - Empty State Recovery Action Focus Styles
**Learning:** Empty states with interactive recovery actions (like "Clear all filters") require explicit focus-visible styles and aria-labels. Without them, keyboard users miss the clear visual indicator that the action is available. Using `type="button"` prevents accidental form submissions if the empty state is nested.
**Action:** Always add explicit focus-visible styling (e.g. `focus-visible:ring-2`), `aria-label`, and `type="button"` attributes to interactive elements in placeholder/empty state components.
