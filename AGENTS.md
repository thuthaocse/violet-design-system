# AGENTS.md — violet-design-system

React design system published on npm. Every surface is a gradient; text is always solid. Dark and
light are both first-class. The whole palette derives from one configurable `primary` color
(default Violet `#6B49E9`). Design reference: `docs/design/mockup-a.html`.

## Layout

| Path | What |
| --- | --- |
| `packages/config-ts` | Shared tsconfig bases (`base`, `library`, `react-library`) |
| `packages/config-eslint` | Shared ESLint flat config |
| `packages/tokens` | Color engine, contrast solver, roles, gradients, CSS writer, CLI (milestone 2) |
| `packages/react` | `violet-kit` components and theme runtime (milestones 3–4) |
| `apps/storybook`, `apps/examples/{vite,next}` | Docs and packaging smoke apps |
| `docs/` | Guides; `docs/design/` holds the approved mockup and contrast report |
| `.agents/rules/` | Rules every change must follow — read the ones for the area you touch |
| `.agents/skills/` | Step-by-step procedures: `add-component`, `add-token`, `theme-check`, `release` |

## Commands

Run from the repo root (pnpm 9 via Corepack, Node ≥ 20):

```sh
pnpm install
pnpm turbo run lint typecheck test build
pnpm changeset          # describe a public change
```

## Invariants

1. Components use roles only (`var(--vds-*)`). No hex/rgb/hsl/oklch literals in `packages/react`
   (Stylelint enforces once the package exists). Raw colors live only in `packages/tokens`.
2. Every gradient sits on a solid `background-color` fallback.
3. Text is never a gradient.
4. Never put text on `--vds-brand`; it is the exact, unadjusted base color for non-text use.
5. Contrast beats exact brand reproduction: text on steps 1–2 ≥ 4.5:1, `on-primary` on every
   primary gradient stop (rest, hover, active) ≥ 4.5:1, focus ring vs background ≥ 3:1.
6. Class prefix `vds-`, custom-property prefix `--vds-`, no hashed class names.
7. Any public API change needs a changeset.
8. Plain CSS in `@layer vds.reset, vds.tokens, vds.components`; logical properties; no
   `!important`; variants via `data-*`; honor `prefers-reduced-motion`.

## Definition of done (component)

Story in both themes × 3 sample primaries (Violet `#6B49E9`, Orchid `#C8A2C8`, Blue `#0000FF`),
axe test, keyboard test, docs entry, changeset, checked against `docs/design/mockup-a.html`.

## Rules index

- `.agents/rules/tokens.md` — color engine and role names
- `.agents/rules/components.md` — component structure and API
- `.agents/rules/styling.md` — CSS conventions and gradients
- `.agents/rules/a11y.md` — accessibility
- `.agents/rules/testing.md` — test expectations
- `.agents/rules/release.md` — changesets and publishing
