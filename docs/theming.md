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

1. **Zero config** — import the prebuilt `styles.css` (Violet `#6B49E9`).
2. **Config file** — put `{ "primary": "#C8A2C8" }` in `violet.config.json`, then
   `npx violet-tokens --out theme.css` (`--config <file>` reads another file; `--primary` overrides
   it). Import `theme.css` after `violet-kit/styles.css`. See [Vite](./frameworks/vite.md).
3. **Runtime** — `<ThemeProvider primary="#C8A2C8" defaultTheme="system">` renders an SSR-safe
   inline `<style>` generated during render. See [Next.js](./frameworks/next.md).

## Persistence

`useTheme().setTheme()` sets or removes `data-theme` and stores `vds-theme` in localStorage.
`<ThemeScript />` (from `violet-kit` or the hook-free `violet-kit/server`) is a blocking head script
so pages paint the stored theme first; in Next.js add `suppressHydrationWarning` to `<html>`. The
raw text is exported as `themeScript` for non-React pages. `storage="cookie"` with
`getThemeFromCookie(request.headers.get("cookie"))` lets the server render `data-theme` itself.

## Contrast first

If the chosen primary cannot carry readable text, `--vds-primary` and the gradient stops move in
lightness until they pass; the exact input stays available as `--vds-brand` for non-text use.
