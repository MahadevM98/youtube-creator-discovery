
## $(date +%Y-%m-%d) - Consistent Focus States on Form Overlays
**Learning:** Icon-only overlay buttons (like clear buttons inside text inputs) often lack visual focus indicators (`focus-visible`) by default in Tailwind, making them inaccessible to keyboard users navigating through forms. Testing text matchers can also be brittle when UI uses proper typography (e.g., ellipses `…` vs `...`).
**Action:** Always verify that overlay buttons inside inputs have explicit `focus-visible:ring-2` styles and `focus:outline-none`. When updating UI text, ensure corresponding test assertions are updated, preferring partial regex matches to avoid typographic strictness failures.
