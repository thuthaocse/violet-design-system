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
3. **Runtime** — `<ThemeProvider primary="#C8A2C8" defaultTheme="system">` renders an SSR-safe
   inline `<style>` generated during render.

## Persistence

`useTheme().setTheme()` sets or removes `data-theme` and stores `lds-theme` in localStorage.
`<ThemeScript />` (from `@lilac/ui` or the hook-free `@lilac/ui/server`) is a blocking head script
so pages paint the stored theme first; in Next.js add `suppressHydrationWarning` to `<html>`. The
raw text is exported as `themeScript` for non-React pages. `storage="cookie"` with
`getThemeFromCookie(request.headers.get("cookie"))` lets the server render `data-theme` itself.

## Contrast first

If the chosen primary cannot carry readable text, `--lds-primary` and the gradient stops move in
lightness until they pass; the exact input stays available as `--lds-brand` for non-text use.
