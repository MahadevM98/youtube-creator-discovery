## 2024-05-24 - Accessible Empty States
**Learning:** Recovery action buttons in empty states (like EmptyState.tsx) can easily be missed by keyboard/screen reader users if they lack explicit `type="button"`, `aria-label`, and `focus-visible` styles.
**Action:** Always verify that actionable elements within placeholder components have robust accessibility attributes and visible focus states.
