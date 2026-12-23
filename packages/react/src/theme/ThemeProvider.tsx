import { DEFAULT_PRIMARY, createTheme } from "violet-tokens";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  applyTheme,
  readStoredTheme,
  systemTheme,
  writeStoredTheme,
  type ResolvedTheme,
  type ThemeChoice,
  type ThemeStorage,
} from "./storage.js";

export interface ThemeContextValue {
  /** What the person chose; `system` follows the operating system. */
  theme: ThemeChoice;
  /** The theme on screen right now. */
  resolvedTheme: ResolvedTheme;
  /** Applies a theme at once, without reload, and remembers an explicit choice. */
  setTheme: (theme: ThemeChoice) => void;
  /** The base color the palette is generated from. */
  primary: string;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  children?: ReactNode;
  /**
   * One base color; every color role is generated from it. Omit it to keep the prebuilt
   * default Violet palette from `violet-kit/styles.css`.
   */
  primary?: string;
  /** Theme used until the person picks one. Defaults to `system`. */
  defaultTheme?: ThemeChoice;
  /** Where an explicit choice is kept: `local` (localStorage) or `cookie` (readable on the server). */
  storage?: ThemeStorage;
  /** CSP nonce for the generated `<style>`. */
  nonce?: string;
}

/**
 * Generates the theme for `primary` during render (memoized, so it also works in server rendering)
 * and owns the light/dark choice. Pair it with `<ThemeScript />` in `<head>` to avoid a flash.
 */
export function ThemeProvider({ children, primary, defaultTheme = "system", storage = "local", nonce }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeChoice>(defaultTheme);
  const [system, setSystem] = useState<ResolvedTheme>("dark");

  useEffect(() => {
    const stored = readStoredTheme(storage);
    const initial = stored ?? defaultTheme;
    setThemeState(initial);
    applyTheme(initial);
    setSystem(systemTheme());
    const query = typeof window.matchMedia === "function" ? window.matchMedia("(prefers-color-scheme: light)") : null;
    const onChange = () => setSystem(systemTheme());
    query?.addEventListener("change", onChange);
    return () => query?.removeEventListener("change", onChange);
  }, [defaultTheme, storage]);

  const setTheme = useCallback(
    (next: ThemeChoice) => {
      setThemeState(next);
      applyTheme(next);
      writeStoredTheme(storage, next);
    },
    [storage],
  );

  const css = useMemo(() => (primary ? createTheme({ primary, name: "custom" }) : ""), [primary]);
  const value = useMemo<ThemeContextValue>(
    () => ({ theme, resolvedTheme: theme === "system" ? system : theme, setTheme, primary: primary ?? DEFAULT_PRIMARY }),
    [theme, system, setTheme, primary],
  );

  return (
    <ThemeContext.Provider value={value}>
      {css && <style nonce={nonce} data-vds-theme="" dangerouslySetInnerHTML={{ __html: css }} />}
      {children}
    </ThemeContext.Provider>
  );
}

/** The current theme and a setter. Must be used inside `<ThemeProvider>`. */
export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used inside <ThemeProvider>");
  return value;
}
