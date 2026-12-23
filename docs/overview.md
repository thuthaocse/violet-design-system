# Overview

Violet is a React design system where every surface — buttons, page background, rail, surfaces,
fields, accents — is a gradient, and text is always solid. Dark and light themes are both
first-class. One config value, `primary` (default Violet `#6B49E9`), derives the whole palette.

## Packages

| Package | Status | Purpose |
| --- | --- | --- |
| `@violet/config-ts` | ready (private) | Shared tsconfig bases |
| `@violet/config-eslint` | ready (private) | Shared ESLint flat config |
| `violet-tokens` | ready (unpublished) | Color engine, contrast solver, CSS writer, CLI |
| `violet-kit` | theme runtime + all M1–M5 components; `0.1.0-beta` prepared | React components and theme runtime |

## Design reference

- `docs/design/mockup-a.html` — the approved mockup; every component is checked against it in both
  themes.
- `docs/design/contrast-report.txt` — contrast results for the reference primaries.

## Roadmap

1. Scaffold (this): monorepo, config packages, agent rules and skills, CI, Changesets.
2. Color engine. 3. Theme runtime. 4. Core components. 5. Packaging smoke and `0.1.0-beta`.
6. Remaining components, then `1.0.0`.

See also: [tokens](./tokens.md), [theming](./theming.md), [contributing](./contributing.md).
