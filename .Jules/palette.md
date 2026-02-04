## 2024-05-22 - Accessibility of Custom Toggles and Action Links
**Learning:** Custom toggle switches implemented with `appearance-none` inputs often lack visible focus states, making them inaccessible to keyboard users. Also, "View" links in tables are ambiguous without specific context.
**Action:** Always verify `focus-visible` styles on custom inputs and use `aria-label` to provide context for generic action links.

## 2025-02-14 - Password Visibility and Accessibility
**Learning:** Password inputs without visibility toggles are a common frustration and accessibility barrier. Adding a toggle with clear `aria-label` improves usability for everyone, especially those with cognitive disabilities or typing difficulties.
**Action:** Ensure all password inputs have a visibility toggle (Eye/EyeOff) with state-dependent ARIA labels ("Show password" / "Hide password") and are keyboard accessible.
