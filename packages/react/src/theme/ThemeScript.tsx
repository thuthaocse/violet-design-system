import { themeScript } from "./storage.js";

export interface ThemeScriptProps {
  /** CSP nonce, when your policy uses nonces instead of the script's fixed hash. */
  nonce?: string;
}

/**
 * Put in `<head>`, before any stylesheet that paints the page. In Next.js add
 * `suppressHydrationWarning` to `<html>`, because the script sets `data-theme` before React runs.
 */
export function ThemeScript({ nonce }: ThemeScriptProps) {
  return <script nonce={nonce} dangerouslySetInnerHTML={{ __html: themeScript }} />;
}
