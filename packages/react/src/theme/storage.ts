/** A theme the person picked, or `system` to follow `prefers-color-scheme`. */
export type ThemeChoice = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";
export type ThemeStorage = "local" | "cookie";

/** localStorage key and cookie name that hold an explicit choice. */
export const THEME_STORAGE_KEY = "lds-theme";

const isExplicit = (value: unknown): value is ResolvedTheme => value === "light" || value === "dark";

/**
 * Blocking `<head>` script: applies a stored explicit choice as `data-theme` on `<html>` before
 * first paint, so the right background shows without a flash. Static text, so its CSP hash is fixed.
 */
export const themeScript = `(function(){try{var k="${THEME_STORAGE_KEY}",v=localStorage.getItem(k);if(!v){var m=document.cookie.match(/(?:^|; )${THEME_STORAGE_KEY}=(light|dark)/);v=m&&m[1]}if(v==="light"||v==="dark")document.documentElement.setAttribute("data-theme",v)}catch(e){}})();`;

/**
 * Reads the explicit choice from a `Cookie` request header, for server rendering
 * `<html data-theme>` without a script. Returns `undefined` when the person follows the system.
 */
export function getThemeFromCookie(cookieHeader: string | null | undefined): ResolvedTheme | undefined {
  if (!cookieHeader) return undefined;
  for (const part of cookieHeader.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === THEME_STORAGE_KEY) {
      const value = decodeURIComponent(rest.join("="));
      return isExplicit(value) ? value : undefined;
    }
  }
  return undefined;
}

export function readStoredTheme(storage: ThemeStorage): ThemeChoice | undefined {
  if (typeof document === "undefined") return undefined;
  try {
    const value = storage === "cookie" ? getThemeFromCookie(document.cookie) : localStorage.getItem(THEME_STORAGE_KEY);
    return isExplicit(value) ? value : undefined;
  } catch {
    return undefined;
  }
}

export function writeStoredTheme(storage: ThemeStorage, choice: ThemeChoice): void {
  try {
    if (storage === "cookie") {
      document.cookie =
        choice === "system"
          ? `${THEME_STORAGE_KEY}=; Path=/; Max-Age=0; SameSite=Lax`
          : `${THEME_STORAGE_KEY}=${choice}; Path=/; Max-Age=31536000; SameSite=Lax`;
    } else if (choice === "system") {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, choice);
    }
  } catch {
    // Storage can be blocked (private mode, sandboxed iframes); the theme still applies for this page.
  }
}

/** Sets `data-theme` on `<html>`, or removes it so CSS follows `prefers-color-scheme`. */
export function applyTheme(choice: ThemeChoice): void {
  const root = document.documentElement;
  if (choice === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", choice);
}

export function systemTheme(): ResolvedTheme {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return "dark";
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}
