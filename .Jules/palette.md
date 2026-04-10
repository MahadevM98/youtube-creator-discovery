## 2024-05-22 - Accessibility of Custom Toggles and Action Links
**Learning:** Custom toggle switches implemented with `appearance-none` inputs often lack visible focus states, making them inaccessible to keyboard users. Also, "View" links in tables are ambiguous without specific context.
**Action:** Always verify `focus-visible` styles on custom inputs and use `aria-label` to provide context for generic action links.

## 2025-02-14 - Password Visibility and Accessibility
**Learning:** Password inputs without visibility toggles are a common frustration and accessibility barrier. Adding a toggle with clear `aria-label` improves usability for everyone, especially those with cognitive disabilities or typing difficulties.
**Action:** Ensure all password inputs have a visibility toggle (Eye/EyeOff) with state-dependent ARIA labels ("Show password" / "Hide password") and are keyboard accessible.

## 2026-02-06 - Custom Toggle Focus Visibility
**Learning:** Custom checkboxes (like toggle switches) styled with `appearance-none` and `focus:outline-none` often become invisible to keyboard users because the default focus ring is removed.
**Action:** Always replace `focus:outline-none` with explicit `focus-visible` styles (e.g., `focus-visible:ring-2`) on custom form controls to ensure accessibility.

## 2026-02-09 - Character Counters for Limited Inputs
**Learning:** Inputs with `maxLength` attributes often frustrate users when they hit the limit unexpectedly without visual feedback. A simple "current/max" counter provides necessary context.
**Action:** Always include a visual character counter for inputs with `maxLength` < 200, positioned near the label or input.

## 2026-02-19 - Consistent Focus on Embedded Toggles
**Learning:** Interactive elements embedded within inputs (like password or API key visibility toggles) are often overlooked for focus styles, making them invisible to keyboard navigation despite having `aria-label`.
**Action:** Ensure embedded buttons have explicit `focus:ring-2` styles that match the input's focus state, including `rounded-r-lg` or `ring-offset` adjustments for visual continuity.

## 2026-02-20 - Clear Button for Search Inputs
**Learning:** Search inputs often require users to modify queries frequently. A dedicated "Clear" button improves efficiency and reduces friction compared to manual backspacing.
**Action:** Implement clear buttons for search/filter inputs using `absolute` positioning within a `relative` container, ensuring the button is keyboard accessible and has a descriptive `aria-label`.

## 2026-04-10 - Recovery Actions in Empty States Focus Visibility
**Learning:** Recovery actions (such as clear filter buttons or registration links) inside empty states and placeholder components often lack explicit focus-visible styles. This creates a critical accessibility issue where keyboard users cannot easily navigate to or identify the action to unblock themselves when reaching a dead end.
**Action:** Always ensure that interactive elements within empty states, error fallbacks, and activation placeholders have explicit `focus-visible` styles (e.g., `focus-visible:ring-2 focus-visible:ring-offset-2`) and descriptive `aria-label`s to support keyboard navigation.
