# Vite

Working app: [`apps/examples/vite`](../../apps/examples/vite). It sets its color in a config file.

```sh
npm i violet-kit violet-tokens react react-dom
```

1. Put the base color in `violet.config.json`:

   ```json
   { "primary": "#0F766E" }
   ```

2. Generate `theme.css` before `dev` and `build` (add `src/theme.css` to `.gitignore`):

   ```json
   "scripts": {
     "dev": "violet-tokens --out src/theme.css && vite",
     "build": "violet-tokens --out src/theme.css && vite build"
   }
   ```

3. Import the stylesheets, then `theme.css` so its colors win:

   ```ts
   import "violet-kit/styles.css";
   import "./theme.css";
   ```

4. Run the theme script before first paint, so a stored light/dark choice never flashes the
   other theme. In `vite.config.ts`:

   ```ts
   import { themeScript } from "violet-kit/server";

   plugins: [
     react(),
     { name: "violet-theme-script", transformIndexHtml: () => [{ tag: "script", children: themeScript, injectTo: "head-prepend" }] },
   ],
   ```

5. Wrap the app in `<ThemeProvider>` (no `primary`; the colors come from `theme.css`) and call
   `useTheme().setTheme("light" | "dark" | "system")` from your theme control.
