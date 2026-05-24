
## 2024-05-24 - EmptyState Action Button Accessibility
**Learning:** Found that the main call-to-action button in the `EmptyState` component was lacking focus visibility styles (`focus-visible`) making it hard to see when navigating by keyboard, and was missing the `type="button"` attribute, which could lead to accidental form submissions if the component is used inside a form context.
**Action:** When creating recovery actions in empty states or placeholder components, always ensure they have explicit `focus-visible` styles, a declared `type="button"`, and descriptive `aria-label`s to support robust keyboard and screen reader accessibility.
