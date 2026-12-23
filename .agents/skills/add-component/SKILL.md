---
name: add-component
description: Use when adding a new React component to packages/react.
---

# Add a component

1. Read `.agents/rules/components.md`, `styling.md`, `a11y.md`, `testing.md`.
2. Find the component in `docs/design/mockup-a.html`; note its states in both themes.
3. Create `packages/react/src/components/<name>/` with `Name.tsx`, `name.css`, `Name.test.tsx`,
   `Name.stories.tsx`, `index.ts`. Build on the matching React Aria Component.
4. CSS: root `.vds-<name>` in `@layer vds.components`; roles only; solid fallback under every
   gradient; variants via `data-*`.
5. Export from `src/index.ts`.
6. Stories: both themes × Violet `#6B49E9`, Orchid `#C8A2C8`, Orange `#F97316`.
7. Tests: behavior, keyboard, jest-axe in both themes.
8. Docs entry in `docs/`, then `pnpm changeset` (minor).
9. Run the `theme-check` skill, then `pnpm turbo run lint typecheck test build`.
