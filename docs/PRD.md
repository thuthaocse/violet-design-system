# PRD: Lilac gradient design system (`lilac-design-system`)

Source: the approved plan from the Violet session (22 Dec 2026), plus the approved visual mockup
`mockup-a.html` (copy it into this repo as `docs/design/mockup-a.html`; it is the design reference
for `design_check`).

## Goal
A React design system published on npm. Every surface uses a gradient (buttons, page background,
rail/sidebar, surfaces, fields, accent elements); text is always solid. Dark and light are both
first-class themes. The whole palette derives from one configurable base color. The repo ships
AGENTS.md, rules, skills and docs that keep it clean.

## Approved visual direction (from the mockup)
- Default primary (Lilac): `#6B49E9`. Sample recolors: Orchid `#C8A2C8`, Blue `#0000FF`.
- Primary gradient: vertical (180deg), darker top → base at 45% → lighter bottom. Reference stops for
  Lilac: `#5E42E2` → `#6B49E9` → `#865FF5`; the contrast solver may move an outer stop (Lilac bottom
  becomes `#8058EE` so white text keeps ≥ 4.5:1).
- Solid primary elements carry `--lds-shadow-primary`: 1 px inner top highlight + soft glow below in
  the primary hue. Outlined, plain and disabled buttons have no glow.
- Dark neutrals are warm gray: bg `#1F1E1D`, surface/field `#262624`, surface-2 `#2F2E2C`,
  line `#3A3936`. Light neutrals use the same hue at low chroma.
- Selected rows/options: neutral surface tinted with 8–12% primary, border = focus color
  (lavender `#B79CF0`-like in dark). Focus on fields: focus-color border + 3 px halo.
- Radio groups can render as cards (`data-style="cards"`).
- Radii: xs 4, sm 6, md 10, lg 14, pill. Spacing 4 px base. Targets ≥ 44 px (sm 44, md 48, lg 56).
- Font: system stack by default, configurable.
- Status seeds: info `#0D74CE`, success `#18794E`, warning `#FFC53D`, danger `#CD2B31`, through the
  same generator.

## Requirements
1. Gradients on buttons, backgrounds and accent elements; every gradient has a solid
   `background-color` fallback; text never a gradient.
2. Default base color = Lilac `#6B49E9`.
3. One config value (`primary`) derives the 12-step scale per theme, intent states, gradients,
   shadows and the on-color for text.
4. Dark and light themes; switching changes backgrounds and gradients too.
5. Public npm package anyone can install and recolor.
6. Repo has AGENTS.md, rules, skills and docs.

## Acceptance criteria
- `createTheme({ primary: X })` is deterministic and every generated color is in sRGB gamut.
- Contrast beats exact brand reproduction, in both themes, for any sRGB X:
  text on step 1–2 ≥ 4.5:1 (3:1 large); `on-primary` on every primary gradient stop (rest, hover,
  active) ≥ 4.5:1 (generator target 4.6); focus ring vs background ≥ 3:1.
- X is always emitted unchanged as `--lds-brand` (non-text use only). Step 9 / `--lds-primary` = X
  only when X passes the rule.
- Changing only `primary` changes every primary-derived var and nothing else.
- Toggling `data-theme` on `<html>` swaps page gradient, surfaces and button gradients without
  reload; with no attribute and no stored choice, `prefers-color-scheme` decides.
- Explicit theme choice persists across reloads; SSR pages paint the chosen theme first, no flash.
- Every component that paints a background has a solid fallback under its gradient.
- Clean Vite app and clean Next.js app: install, import CSS, set primary via one config → recolored.
- ESM with `exports` + types, `sideEffects: ["*.css"]`, no hashed class names (prefix `lds-`).
- Publishing only from CI via Changesets with npm provenance (OIDC trusted publishing).

## Architecture
- **Color engine** (`packages/tokens`, framework-agnostic TS): `generatePalette` in OKLCH → 12 steps
  per theme (1–2 app bg, 3–5 component bg, 6–8 borders, 9–10 solid, 11–12 text); hue fixed, chroma
  peaks at 9, per-theme lightness tables, chroma clipped to gamut; neutral = gray tinted with primary
  hue; status colors via fixed seeds.
- **Contrast solver**: `on-primary` = black if Y(X) ≥ 0.179 else white; move any stop that misses
  4.6:1 away from the text color in OKLCH L, keeping hue, clipping chroma, preserving stop order.
- **Roles** (prefix `--lds-`): `brand`, `primary`, `-hover`, `-active`, `-focus`, `-subtle-bg`,
  `-border`, `-text`, `on-primary`; app roles `bg`, `rail`, `surface`, `surface-2..4`, `field`,
  `text`, `muted`, `line`, `line-strong`, `code`, `selected-bg`, `focus-halo`, `inverse`,
  `on-inverse`, `backdrop`; shadows `shadow-1`, `shadow-2`, `shadow-primary(-hover)`,
  `shadow-inset`.
- **Gradients**: `gradient-primary(-hover/-active)`, `-primary-subtle`, `-page`, `-rail`,
  `-surface`, `-button(-hover/-active)`, `-field`, `-selected`, `-inverse`, `-code`,
  `-info/-success/-warning/-danger` (+ subtle); neutral gradients mix 6–10% primary.
- **Output CSS**: `:root,[data-theme=dark]{color-scheme:dark;…}`, `[data-theme=light]{…}`,
  `@media (prefers-color-scheme: light){:root:not([data-theme]){…}}`; scoped themes on any subtree.
- **Ways to set primary** (same pure function): zero-config `styles.css` (default Lilac, prebuilt);
  `lilac.config.json` + `npx <pkg> theme` CLI writing `theme.css`; runtime
  `<ThemeProvider primary theme="system|light|dark">` rendering an inline `<style>` (SSR-safe).
- **Persistence**: `useTheme().setTheme()` sets/removes `data-theme`, stores `lds-theme` in
  localStorage; `<ThemeScript />` / `themeScript` blocking head script (static, CSP hash documented);
  `storage="cookie"` + `getThemeFromCookie()` option.
- **Styling**: plain CSS + custom properties in `@layer lds.reset, lds.tokens, lds.components`;
  logical properties; `prefers-reduced-motion`; no `!important`; variants via `data-*`.
- **Behavior/a11y**: React Aria Components. React ≥ 18 peer.
- **Build**: pnpm workspaces + Turborepo; tsup for JS/types, Lightning CSS for CSS.
- **Docs**: Storybook (theme + primary picker toolbar, a11y addon) + markdown guides in `docs/`.
- **Tests**: Vitest + Testing Library + jest-axe; Playwright for theme toggling and first paint.

## Repo structure
```
AGENTS.md
.agents/rules/   tokens.md components.md styling.md a11y.md testing.md release.md
.agents/skills/  add-component add-token theme-check release
docs/            getting-started theming color-generation gradients dark-light customization
                 frameworks/{vite,next} troubleshooting decisions/ADR-*  design/mockup-a.html
packages/tokens  src/{generate-palette,contrast-solver,roles,gradients,contrast,emit-css,cli}.ts test/
packages/react   src/components/<name>/{Name.tsx,name.css,Name.test.tsx,Name.stories.tsx,index.ts}
                 src/theme/{ThemeProvider.tsx,useTheme.ts,ThemeScript.tsx} src/index.ts
packages/icons   (later)   packages/config-eslint  packages/config-ts
apps/storybook   apps/examples/{vite,next}
.changeset/  .github/workflows/{ci.yml,release.yml}  turbo.json  pnpm-workspace.yaml
```
AGENTS.md invariants: roles only in components (Stylelint bans hex/rgb/hsl in `packages/react`);
fallback under every gradient; text never gradient; never text on `--lds-brand`; public API change
needs a changeset; class prefix `lds-`, no hashing. Component definition of done: story in both
themes × 3 sample primaries, axe test, keyboard test, docs entry, changeset.

## Milestones

**Status (23 Dec 2026):** milestones 1–6 are done: scaffold, color engine (`packages/tokens`), theme
runtime, all 41 M1–M5 components (`packages/react`, Storybook in `apps/storybook`), and the Vite and
Next examples smoke-tested from packed tarballs (`apps/examples`). Changesets is in `beta` pre mode,
so the next release is `0.1.0-beta.0`; `1.0.0` waits for feedback on the beta. Milestone 7 is optional.

1. **Scaffold**: monorepo, config packages, AGENTS.md, rules, skills, CI skeleton, Changesets,
   LICENSE (MIT).
2. **Color engine**: generatePalette, contrast solver, roles, gradients, shadows, CSS writer, CLI.
   Matrix tests: bases `#6B49E9 #C8A2C8 #0000FF #FFFF00 #808080 #767676 #000000` × 2 themes —
   determinism, gamut, monotonic lightness, contrast (incl. hover/active stops), `--lds-brand` exact.
3. **Theme runtime**: default CSS, data-theme + system, ThemeProvider/useTheme/ThemeScript, cookie
   option, scoped themes, Storybook toolbar. Playwright: toggle changes computed `background-image`
   on `body` and `.lds-button`, fallback present.
4. **M1 + M2**: Typography, Box/Stack, Icon slot; Button (`intent` primary|info|danger|success|
   secondary, `variant` solid-gradient|outlined|plain, `size` sm|md|lg, `loading`, start/end
   icons), IconButton, Input, Textarea, Checkbox, Radio (incl. cards), Switch, Select, Slider.
5. **Packaging smoke**: tarball into Vite and Next examples; recolor via config file and provider;
   theme toggle; first-paint test with JS delayed. Prepare `0.1.0-beta` release (publish needs the
   owner's npm trusted-publisher setup).
6. **M3–M5**: Card/Surface, Badge, Tag, Alert, Progress, Loader/Skeleton, Tooltip, Toast; Tabs,
   SegmentedControl, Breadcrumb, Pagination, Menu/Dropdown, Popover, Dialog, Drawer,
   Collapse/Accordion, Stepper; Table, Calendar/DatePicker. Then `1.0.0`.
7. Optional: migrate Violet's `web/design-system` to consume the package.

Each component is checked against `docs/design/mockup-a.html` with `design_check`, both themes.

## Defaults for still-open questions (change before starting if wrong)
- Package names `@lilac/ui` + `@lilac/tokens`, CSS prefix `--lds-` / `.lds-`.
- License MIT. React only for now. React Aria Components. Storybook on GitHub Pages.
- Contrast-first for mid-luminance brands (exact color kept in `--lds-brand`).
- Gradient hue direction and light-scale monotonicity follow the mockup's generator (step 9 = base
  only when monotonic and contrast allow).
