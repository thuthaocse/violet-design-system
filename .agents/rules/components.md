# Rule: components

- Location: `packages/react/src/components/<name>/{Name.tsx,name.css,Name.test.tsx,Name.stories.tsx,index.ts}`.
- Behavior and a11y come from React Aria Components; do not hand-roll focus or keyboard logic.
- Root class `vds-<name>`; parts `vds-<name>__<part>`; variants as `data-*` attributes
  (`data-intent`, `data-variant`, `data-size`), never extra class names.
- Public props are typed and exported from the component `index.ts` and `src/index.ts`.
- Shared vocabulary: `intent` (primary|info|danger|success|secondary), `variant`
  (solid-gradient|outlined|plain), `size` (sm|md|lg → targets 44/48/56 px).
- Solid primary elements carry `--vds-shadow-primary`; outlined, plain and disabled do not glow.
- Done = story in both themes × 3 sample primaries, axe test, keyboard test, docs entry, changeset.
