# Theming

## Themes

```css
:root, [data-theme="dark"] { color-scheme: dark; /* dark roles */ }
[data-theme="light"]       { color-scheme: light; /* light roles */ }
@media (prefers-color-scheme: light) {
  :root:not([data-theme]) { /* light roles */ }
}
```

With no `data-theme` and no stored choice, `prefers-color-scheme` decides. Any subtree can carry
its own `data-theme`. Switching changes backgrounds and gradients, not only text.

## Setting the primary color

All three paths call the same pure `createTheme({ primary })`:

1. **Zero config** — import the prebuilt `styles.css` (Lilac `#6B49E9`).
2. **Config file** — `lilac.config.json` + CLI writes `theme.css`. Today the `@lilac/tokens` CLI
   takes the color directly: `npx lilac-tokens --primary "#C8A2C8" --out theme.css`.
3. **Runtime** — `<ThemeProvider primary="#C8A2C8" theme="system">` renders an SSR-safe inline
   `<style>`.

## Persistence

`useTheme().setTheme()` sets or removes `data-theme` and stores `lds-theme` in localStorage.
`<ThemeScript />` is a blocking head script so SSR pages paint the chosen theme first. A
`storage="cookie"` option with `getThemeFromCookie()` supports server-rendered theme choice.

## Contrast first

If the chosen primary cannot carry readable text, `--lds-primary` and the gradient stops move in
lightness until they pass; the exact input stays available as `--lds-brand` for non-text use.
