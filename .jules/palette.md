
## 2026-02-22 - Empty State Reset Button Accessibility
**Learning:** Buttons in empty states (like "Clear all filters") used as fallback actions can inadvertently submit forms or break keyboard navigation if they lack `type="button"` and explicit focus states, especially when rendered dynamically within form contexts.
**Action:** Ensure all fallback/recovery action buttons have explicit `type="button"`, descriptive `aria-label`s, and `focus-visible` ring styles.
