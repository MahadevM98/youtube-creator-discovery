## 2024-05-22 - Accessibility of Custom Toggles and Action Links
**Learning:** Custom toggle switches implemented with `appearance-none` inputs often lack visible focus states, making them inaccessible to keyboard users. Also, "View" links in tables are ambiguous without specific context.
**Action:** Always verify `focus-visible` styles on custom inputs and use `aria-label` to provide context for generic action links.

## 2026-02-03 - Password Visibility Toggle
**Learning:** Adding a "Show/Hide Password" toggle improves usability but requires adjusting the input's padding (e.g., `pr-10`) to prevent text from overlapping with the absolute-positioned button.
**Action:** Ensure sufficient padding on the side where the inner button is placed and use dynamic `aria-label` ("Show password" vs "Hide password") for accessibility.
