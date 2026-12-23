# violet-tokens

The color engine behind [`violet-kit`](https://www.npmjs.com/package/violet-kit): give it **one
base color** and it generates the full dark and light palette as CSS custom properties — 12-step
scales, gradients, shadows, focus and text colors. No React needed; use it from any framework or
from the command line.

```sh
npm i violet-tokens
```

**See the generated themes live:** [Storybook](https://violet-storybook.vercel.app) — switch the main color in the toolbar.

## What it guarantees

- **Readable text:** text on the primary gradient keeps at least 4.5:1 contrast on every stop
  (rest, hover and pressed). When a base color can't, the gradient stops move lighter or darker
  until it does. Your exact input is always kept as `--vds-brand`, for logos and illustrations.
- **Deterministic:** the same color always gives byte-identical CSS.
- **In gamut:** every generated color is a valid sRGB color.

## Command line

Put the color in `violet.config.json`:

```json
{ "primary": "#0F766E" }
```

Then generate the CSS:

```sh
npx violet-tokens --out src/theme.css
```

| Option | Meaning |
| --- | --- |
| `--config <file>` | Read another JSON file (default `./violet.config.json` when it exists) |
| `--primary <hex>` | Use this color; wins over the config file |
| `--name <name>` | `data-primary` name for the scoped blocks (default `violet`) |
| `--out <file>` | Write to a file; prints to stdout when left out |

With `violet-kit`, import the generated file after its stylesheet so your colors win:

```ts
import "violet-kit/styles.css";
import "./theme.css";
```

## JavaScript API

```ts
import { createTheme, emitCss, generatePalette, contrast } from "violet-tokens";

// CSS for one base color: dark (default), light, and prefers-color-scheme.
const css = createTheme({ primary: "#E11D48" });

// Several named primaries; switch at runtime with data-primary="ocean" on any element.
const multi = emitCss({ primaries: { violet: "#6B49E9", ocean: "#0369A1" }, defaultPrimary: "violet" });

// The raw 12-step OKLCH scales.
const { dark, light } = generatePalette("#6B49E9");

contrast("#FFFFFF", "#6B49E9"); // WCAG contrast ratio
```

## Output

```css
@layer vds.tokens {
  :root, [data-theme="dark"] { color-scheme: dark; --vds-primary: …; --vds-gradient-primary: …; }
  [data-theme="light"] { color-scheme: light; … }
  @media (prefers-color-scheme: light) { :root:not([data-theme]) { … } }
}
```

Every gradient role (`--vds-gradient-*`) has a solid fallback (`--vds-bg`, `--vds-surface`,
`--vds-primary`…) to use as `background-color` underneath it.

## License

MIT
