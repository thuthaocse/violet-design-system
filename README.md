# violet-design-system

[![violet-kit on npm](https://img.shields.io/npm/v/violet-kit?label=violet-kit)](https://www.npmjs.com/package/violet-kit)
[![violet-tokens on npm](https://img.shields.io/npm/v/violet-tokens?label=violet-tokens)](https://www.npmjs.com/package/violet-tokens)

A React design system where every surface uses a gradient and the whole palette, in dark and
light themes, comes from one base color. The default base is Violet `#6B49E9`.

- Spec: [`docs/PRD.md`](docs/PRD.md)
- Visual reference: [`docs/design/mockup-a.html`](docs/design/mockup-a.html)
- Agent and contributor rules: [`AGENTS.md`](AGENTS.md), [`docs/contributing.md`](docs/contributing.md)

## Install

```sh
npm i violet-kit
```

```tsx
import "violet-kit/styles.css";
import { Button, ThemeProvider } from "violet-kit";

<ThemeProvider primary="#6B49E9">
  <Button>Publish</Button>
</ThemeProvider>;
```

Releases and changelogs: [GitHub Releases](https://github.com/thuthaocse/violet-design-system/releases).

## Packages

| Package | What it is |
|---|---|
| `violet-tokens` | OKLCH color engine, contrast solver, CSS writer and `violet-tokens` CLI |
| `violet-kit` | React components, theme runtime and the prebuilt `styles.css` ([guide](docs/components.md)) |
| `@violet/config-ts`, `@violet/config-eslint` | Shared TypeScript and ESLint config |

## Commands

```sh
pnpm install
pnpm build
pnpm test
pnpm lint
pnpm typecheck
pnpm changeset
```

## Example apps

- [`apps/examples/vite`](apps/examples/vite): color from `violet.config.json` ([guide](docs/frameworks/vite.md))
- [`apps/examples/next`](apps/examples/next): color from `<ThemeProvider primary>` ([guide](docs/frameworks/next.md))
- `pnpm turbo run smoke` installs the packed tarballs into fresh copies of both, builds them and
  checks recoloring, theme switching and first paint in a browser.
