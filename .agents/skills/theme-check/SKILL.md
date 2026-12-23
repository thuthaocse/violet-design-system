---
name: theme-check
description: Use after any visual change to verify both themes and several primaries against the mockup.
---

# Theme check

1. Open Storybook (`apps/storybook`) and the reference `docs/design/mockup-a.html`.
2. For each of dark and light, and each primary `#6B49E9`, `#C8A2C8`, `#0000FF`:
   - surfaces, page and buttons show gradients; each has a solid fallback;
   - text is solid and passes the contrast thresholds in `.agents/rules/a11y.md`;
   - selected rows use the tinted surface with the focus-color border (dark ≈ `#B79CF0`);
   - solid primary buttons glow; outlined, plain and disabled do not.
3. Toggle `data-theme` at runtime: backgrounds and gradients swap without reload.
4. Compare against `docs/design/contrast-report.txt` for the Violet numbers.
5. Record mismatches as issues or fix them before calling the change done.
