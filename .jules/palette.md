## PALETTE JOURNAL

## 2024-05-22 - Empty State Reset Button Accessibility
**Learning:** Found a pattern where interactive recovery actions (like "Clear all filters" in `EmptyState.tsx`) lacked proper semantic button attributes (`type="button"` to avoid form submission side-effects) and explicitly defined focus indicators. Screen readers also lacked context for the action's purpose since the visible text "Clear all filters" might not convey the full context when navigating out of flow.
**Action:** Always add `type="button"`, descriptive `aria-label`, and explicit `focus-visible` ring styling to recovery/reset buttons in empty states to ensure robust keyboard navigation and screen reader support.
