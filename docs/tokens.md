# Tokens

All custom properties use the `--vds-` prefix. Components consume roles, never raw colors.

## Reference values (Violet, from `docs/design/mockup-a.html`)

| Token | Dark value |
| --- | --- |
| `--vds-brand` / default primary | `#6B49E9` |
| `--vds-gradient-primary` | `linear-gradient(180deg, #5E42E2, #6B49E9 45%, #865FF5)` |
| `--vds-bg` | `#1F1E1D` |
| `--vds-surface`, `--vds-field` | `#262624` |
| `--vds-surface-2` | `#2F2E2C` |
| `--vds-line` | `#3A3936` |
| selected / focus border | `#B79CF0` |

The contrast solver may move an outer stop so `on-primary` keeps ≥ 4.6:1; for Violet the bottom stop
becomes `#8058EE` in the mockup and `#7F58EE` from `violet-tokens` (one byte of rounding apart, see
`docs/design/contrast-report.txt`). `--vds-brand` always keeps the input.

## Palette

`generatePalette(primary)` produces 12 OKLCH steps per theme: 1–2 app background, 3–5 component
background, 6–8 borders, 9–10 solid, 11–12 text. Lightness comes from a fixed table per theme
(`LIGHTNESS`), so it always rises (dark) or falls (light) across the steps. Step 9 is the input
color unchanged only when its lightness sits strictly between steps 8 and 10 and its on-color
reaches 4.6:1; otherwise step 9 is the table lightness at the input's hue (a light base such as
`#C8A2C8` is not pinned). Chroma peaks at step 9 and is clipped to sRGB.

| Step | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dark L | .17 | .20 | .24 | .28 | .32 | .36 | .40 | .44 | .60 | .70 | .82 | .94 |
| Light L | .99 | .975 | .95 | .92 | .89 | .85 | .80 | .73 | .56 | .44 | .41 | .26 |

Neutrals (`generateNeutral()`) are a fixed warm gray (OKLCH chroma 0.0036, hue 106.6), the same for
every primary; the dark page is `#262624` and the rail `#1F1E1D`. Gradients add the primary tint. Status scales come from seeds: info `#0D74CE`, success `#18794E`, warning `#FFC53D`, danger
`#CD2B31`.

## Contrast solver

`on-primary` is black when the solid's relative luminance Y ≥ 0.179, else white. Any gradient stop
under 4.6:1 moves in OKLCH lightness away from the text color (darker under white text, lighter
under black), keeping hue and clipping chroma; no stop is pushed past its neighbor, so the stop
order holds. Hover and active shift the solid 0.035 / 0.07 L away from the text, then solve again.

## Roles

- Primary: `brand`, `primary`, `primary-hover`, `primary-active`, `on-primary`,
  `primary-stop-1`, `primary-stop-3`, `primary-subtle-bg`, `primary-subtle-hover`,
  `primary-border`, `primary-text`, `focus`, `focus-halo`, `selected-bg`, `selected-border`.
- Status (`info`, `success`, `warning`, `danger`): the same set as primary without `brand`, focus
  and selection, e.g. `info`, `info-hover`, `on-info`, `info-subtle-bg`, `info-text`.
- App: `bg`, `rail`, `surface`, `surface-2`…`surface-4`, `field`, `text`, `muted`, `line`,
  `line-strong`, `code`, `inverse`, `on-inverse`, `backdrop`.
- Shadows: `shadow-1`, `shadow-2`, `shadow-inset`, `shadow-<intent>`, `shadow-<intent>-hover`.
- Raw scales: `p-1`…`p-12` (primary), `n-1`…`n-12` (neutral).

## Gradients

`gradient-primary(-hover/-active)`, `gradient-primary-subtle(-hover)`, `gradient-page`,
`gradient-rail`, `gradient-surface`, `gradient-button(-hover/-active)`, `gradient-field`,
`gradient-selected`, `gradient-inverse`, `gradient-code`,
`gradient-info/-success/-warning/-danger` (+ `-hover`, `-active`, `-subtle`, `-subtle-hover`).

Intent gradients have three stops, `linear-gradient(180deg, top, solid 45%, bottom)`: top is
0.027 L darker and turned −3° in hue, bottom 0.065 L lighter, 6% less chromatic and turned +4.5°.
The turn is small on purpose: the base keeps its hue family (violet never drifts to pink).
Neutral gradients mix 6–10% primary. Every gradient has a solid fallback role.

## CSS output

`createTheme({ primary, name })` (or `emitCss({ primaries, defaultPrimary })` for several) writes:

- `:root, [data-theme="dark"]`, `[data-theme="light"]` and
  `@media (prefers-color-scheme: light) { :root:not([data-theme]) }`: status roles plus the default
  primary's roles.
- Per named primary: `:root[data-primary="<name>"], [data-theme="dark"][data-primary="<name>"]`,
  `[data-theme="light"][data-primary="<name>"]`, and the same light media block. A scoped subtree
  sets both `data-theme` and `data-primary` on one element.

Everything sits in `@layer vds.tokens`. CLI:

```sh
npx violet-tokens --primary "#6B49E9" --name violet --out theme.css   # stdout without --out
```

## Scale

Radii xs 4, sm 6, md 10, lg 14, pill. Spacing 4 px base. Targets sm 44, md 48, lg 56 px.
Font: system stack, configurable.

## Motion

| Token | Value | Use |
| --- | --- | --- |
| `--vds-duration-fast` | `120ms` | Hover and color changes, menus and tooltips closing |
| `--vds-duration` | `200ms` | Presses, menus opening, dialogs closing |
| `--vds-duration-slow` | `320ms` | Dialogs, drawers and toasts opening, sliding indicators |
| `--vds-ease` | `cubic-bezier(0.2, 0, 0, 1)` | Default |
| `--vds-ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Light overshoot for presses, checks, switches and overlays |

Override them on `:root` to retime every component. With `prefers-reduced-motion: reduce` none of
this motion runs.
