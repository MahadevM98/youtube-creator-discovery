
## 2024-05-18 - Empty State Recovery Actions
**Learning:** Empty states with "reset" or "clear" recovery actions often lack explicit keyboard focus indicators (relying only on hover states) because they are typically styled as plain text links rather than standard buttons. This makes them difficult to navigate for keyboard-only and screen reader users.
**Action:** Always ensure that recovery actions in empty states or placeholder components have explicit `focus-visible` styles (e.g., `focus-visible:ring-2 focus-visible:ring-offset-2`) and descriptive `aria-label`s to support keyboard navigation and accessibility.
