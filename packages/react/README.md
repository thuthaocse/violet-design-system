# violet-kit

Gradient React components whose whole palette — dark and light — comes from **one base color**.
Every surface is a gradient over a solid fallback, text is always solid, and text keeps at least
4.5:1 contrast on every gradient stop.

```sh
npm i violet-kit
```

**See every component live:** [Storybook](https://violet-storybook.vercel.app) — switch theme and main color in the toolbar.

React 18 or 19. Behavior and accessibility (keyboard, focus, screen readers) come from
[React Aria](https://react-spectrum.adobe.com/react-aria/).

## Quick start

```tsx
import "violet-kit/styles.css";
import { Button, Input, ThemeProvider } from "violet-kit";

export function App() {
  return (
    <ThemeProvider primary="#6B49E9">
      <Input label="Primary color" defaultValue="#6B49E9" />
      <Button>Publish</Button>
    </ThemeProvider>
  );
}
```

Change `primary` to any hex color and every scale, gradient, focus ring and text color follows.
Leave it out to use the built-in Violet theme (`#6B49E9`).

## Light and dark

```tsx
import { useTheme } from "violet-kit";

function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  return <button onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>{theme}</button>;
}
```

- `setTheme("light" | "dark" | "system")` applies at once and remembers the choice
  (`localStorage`, or a cookie with `<ThemeProvider storage="cookie">`).
- With no choice saved, the OS setting (`prefers-color-scheme`) decides.
- To avoid a flash of the wrong theme on reload, put `<ThemeScript />` in `<head>`.

### Next.js (App Router)

```tsx
// app/layout.tsx
import "violet-kit/styles.css";
import { ThemeProvider } from "violet-kit";
import { ThemeScript } from "violet-kit/server";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeProvider primary="#E11D48">{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

Components ship with `"use client"`, so server components can render them. For server-rendered
theme choice, use `storage="cookie"` and `getThemeFromCookie()` from `violet-kit/server`.

### Vite or any bundler

Inject the same script before first paint, e.g. in `vite.config.ts`:

```ts
import { themeScript } from "violet-kit/server";

plugins: [{ name: "violet-theme-script", transformIndexHtml: () => [{ tag: "script", children: themeScript, injectTo: "head-prepend" }] }];
```

To set the color at build time instead of at runtime, see
[`violet-tokens`](https://www.npmjs.com/package/violet-tokens).

## Components

| Group | Components |
| --- | --- |
| Foundations | `Text`, `Box`, `Stack`, `Icon`, `Spinner` |
| Actions and inputs | `Button`, `IconButton`, `Input`, `Textarea`, `Select`/`SelectItem`, `Checkbox`, `RadioGroup`/`Radio`, `Switch`, `Slider` |
| Display and feedback | `Card`, `Badge`, `TagGroup`/`Tag`, `Alert`, `Progress`, `Loader`, `Skeleton`, `Tooltip`, `toast()`/`Toaster` |
| Navigation and overlays | `Tabs`/`TabList`/`Tab`/`TabPanel`, `SegmentedControl`, `Breadcrumbs`, `Pagination`, `MenuTrigger`/`Menu`/`MenuItem`, `DialogTrigger`/`Popover`, `Dialog`, `Drawer`, `Accordion`/`Collapse`, `Stepper` |
| Data | `Table`/`TableHeader`/`Column`/`TableBody`/`Row`/`Cell`, `Calendar`, `DatePicker` |

Shared props: `intent` (`primary`, `info`, `success`, `warning`, `danger`, `secondary`),
`variant` (`solid-gradient`, `outlined`, `plain`) and `size` (`sm`, `md`, `lg` — 44, 48 and
56 px targets).

```tsx
<Button intent="danger" variant="outlined" loading>Deleting…</Button>
<Alert intent="warning" title="Part of your gradient moved">Readable text wins.</Alert>
<Input label="Email" isInvalid errorMessage="Enter an email like name@example.com." />
```

Dates use [`@internationalized/date`](https://react-spectrum.adobe.com/internationalized/date/)
values, e.g. `new CalendarDate(2026, 12, 29)`.

## Styling

- Plain CSS in cascade layers (`vds.reset`, `vds.tokens`, `vds.components`), so your own CSS wins
  without `!important`.
- Stable class names: `.vds-<component>` and `.vds-<component>__<part>`. States and variants are
  `data-*` attributes (`data-intent`, `data-variant`, `data-hovered`, `data-pressed`,
  `data-selected`, `data-disabled`, `data-invalid`…).
- Colors are CSS custom properties: `--vds-primary`, `--vds-gradient-primary`, `--vds-bg`,
  `--vds-surface`, `--vds-text`, `--vds-focus`…
- Scope a theme to part of a page with `data-theme="light"` or `data-theme="dark"` on any element.

```css
.vds-button[data-intent="primary"] {
  border-radius: var(--vds-radius-pill);
}
```

## License

MIT
