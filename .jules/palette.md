## 2024-06-30 - Label in Name constraint for ARIA
**Learning:** When visible text on a button is descriptive enough ("Clear all filters"), adding a slightly different `aria-label` ("Clear all search filters") violates WCAG 2.5.3 (Label in Name) because speech-recognition users may fail to activate it by saying the visible text.
**Action:** Do not add `aria-label` if the visible text is already sufficiently descriptive.
