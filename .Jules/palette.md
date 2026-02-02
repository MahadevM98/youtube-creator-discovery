## 2024-05-22 - Accessibility of Custom Toggles and Action Links
**Learning:** Custom toggle switches implemented with `appearance-none` inputs often lack visible focus states, making them inaccessible to keyboard users. Also, "View" links in tables are ambiguous without specific context.
**Action:** Always verify `focus-visible` styles on custom inputs and use `aria-label` to provide context for generic action links.
