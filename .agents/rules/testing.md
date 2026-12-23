# Rule: testing

- Unit: Vitest. Components: Testing Library + jest-axe. Browser: Playwright.
- Token matrix: bases `#6B49E9 #C8A2C8 #F97316 #0000FF #FFFF00 #808080 #767676 #000000` × dark/light —
  determinism, gamut, monotonic lightness, contrast incl. hover/active stops, `--vds-brand` exact.
- Playwright: toggling `data-theme` changes computed `background-image` on `body` and
  `.vds-button`, fallback `background-color` is present, and SSR first paint has no theme flash.
- Test behavior a consumer can see. No snapshot-only tests, no tests of source text.
- Watch a new test fail before trusting its pass.
- `pnpm turbo run lint typecheck test` must pass before a change is done.
