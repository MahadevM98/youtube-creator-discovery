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

## 2026-02-21 - Mouse vs. Keyboard Focus on Embedded Toggles
**Learning:** Using `focus:ring` on embedded input buttons (like password visibility toggles) creates a jarring, permanent ring when clicked with a mouse, confusing users. The focus style should *only* trigger during keyboard navigation. Also, using `inset-y-0` can make click targets too narrow if not padded properly.
**Action:** Always use `focus-visible:ring-2` instead of `focus:ring-2` for embedded toggle buttons. Ensure the click area spans the full height of the input (`h-full px-3` with `top-1/2 -translate-y-1/2`) for better mouse usability.

## 2026-02-20 - Clear Button for Search Inputs
**Learning:** Search inputs often require users to modify queries frequently. A dedicated "Clear" button improves efficiency and reduces friction compared to manual backspacing.
**Action:** Implement clear buttons for search/filter inputs using `absolute` positioning within a `relative` container, ensuring the button is keyboard accessible and has a descriptive `aria-label`.
