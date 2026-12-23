# Next.js (App Router)

Working app: [`apps/examples/next`](../../apps/examples/next). It sets its color at runtime.

```sh
npm i violet-kit react react-dom
```

`app/layout.tsx`:

```tsx
import "violet-kit/styles.css";
import { ThemeProvider } from "violet-kit";
import { ThemeScript } from "violet-kit/server";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // ThemeScript sets data-theme before React runs.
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

- `ThemeProvider primary` generates the theme during render, so the server HTML already has the
  colors; no client effect is needed.
- Components ship with `"use client"`, so server components can render them directly. Hooks such
  as `useTheme` need a client component of your own (see `app/ThemePicker.tsx`).
- To render `data-theme` on the server without the script, use `storage="cookie"` and
  `getThemeFromCookie((await cookies()).toString())` from `violet-kit/server`. This makes the page
  dynamic.
