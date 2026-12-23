# Rule: styling

- Plain CSS with custom properties, in `@layer lds.reset, lds.tokens, lds.components`.
- Components reference roles only (`var(--vds-*)`). No color literals in `packages/react`.
- Every gradient pairs with a solid fallback:
  ```css
  background-color: var(--vds-primary);
  background-image: var(--vds-gradient-primary);
  ```
- Text color is always solid; never `background-clip: text` with a gradient.
- Primary gradient is vertical (180deg): darker top → base at 45% → lighter bottom.
  Violet reference stops: `#5E42E2` → `#6B49E9` → `#865FF5` (solver may move the outer stop).
- Radii: xs 4, sm 6, md 10, lg 14, pill. Spacing on a 4 px base.
- Logical properties (`padding-inline`, `margin-block`), no `!important`, no hashed classes.
- Motion wrapped in `@media (prefers-reduced-motion: no-preference)`.
