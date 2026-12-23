import "@lilac/ui/styles.css";
import { ThemeProvider } from "@lilac/ui";
import { ThemeScript } from "@lilac/ui/server";
import type { ReactNode } from "react";

export const metadata = { title: "Lilac + Next.js" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // ThemeScript sets data-theme before React runs, so React must not warn about it.
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        {/* One base color at runtime; the generated theme is server-rendered as a <style>. */}
        <ThemeProvider primary="#E11D48">{children}</ThemeProvider>
      </body>
    </html>
  );
}
