import { act, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ThemeProvider, useTheme } from "./ThemeProvider.js";
import { getThemeFromCookie, themeScript } from "./storage.js";

function Toggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  return (
    <div>
      <p>
        {theme}/{resolvedTheme}
      </p>
      <button onClick={() => setTheme("light")}>light</button>
      <button onClick={() => setTheme("dark")}>dark</button>
      <button onClick={() => setTheme("system")}>system</button>
    </div>
  );
}

const root = () => document.documentElement;

describe("setTheme", () => {
  it("applies an explicit choice to <html> at once and remembers it in localStorage", () => {
    render(<ThemeProvider><Toggle /></ThemeProvider>);
    act(() => screen.getByText("light").click());
    expect(root().getAttribute("data-theme")).toBe("light");
    expect(localStorage.getItem("vds-theme")).toBe("light");
    expect(screen.getByText("light/light")).toBeTruthy();
  });

  it("system removes data-theme and forgets the stored choice", () => {
    render(<ThemeProvider><Toggle /></ThemeProvider>);
    act(() => screen.getByText("dark").click());
    act(() => screen.getByText("system").click());
    expect(root().hasAttribute("data-theme")).toBe(false);
    expect(localStorage.getItem("vds-theme")).toBeNull();
  });

  it("cookie storage writes a cookie the server can read back", () => {
    render(<ThemeProvider storage="cookie"><Toggle /></ThemeProvider>);
    act(() => screen.getByText("light").click());
    expect(getThemeFromCookie(document.cookie)).toBe("light");
    expect(localStorage.getItem("vds-theme")).toBeNull();
  });
});

describe("stored choice", () => {
  it("is restored after reload, over defaultTheme", () => {
    localStorage.setItem("vds-theme", "light");
    render(<ThemeProvider defaultTheme="dark"><Toggle /></ThemeProvider>);
    expect(root().getAttribute("data-theme")).toBe("light");
    expect(screen.getByText("light/light")).toBeTruthy();
  });

  it("is applied by the head script before React runs", () => {
    localStorage.setItem("vds-theme", "light");
    new Function(themeScript)();
    expect(root().getAttribute("data-theme")).toBe("light");
  });

  it("the head script falls back to the cookie and ignores junk values", () => {
    document.cookie = "vds-theme=dark; Path=/";
    new Function(themeScript)();
    expect(root().getAttribute("data-theme")).toBe("dark");
    root().removeAttribute("data-theme");
    localStorage.setItem("vds-theme", "purple");
    document.cookie = "vds-theme=; Path=/; Max-Age=0";
    new Function(themeScript)();
    expect(root().hasAttribute("data-theme")).toBe(false);
  });
});

describe("getThemeFromCookie", () => {
  it("finds the choice among other cookies and rejects unknown values", () => {
    expect(getThemeFromCookie("a=1; vds-theme=light; b=2")).toBe("light");
    expect(getThemeFromCookie("xvds-theme=light")).toBeUndefined();
    expect(getThemeFromCookie("vds-theme=sepia")).toBeUndefined();
    expect(getThemeFromCookie(undefined)).toBeUndefined();
  });
});

describe("primary", () => {
  it("server-renders the generated theme for the given color, with the exact input as --vds-brand", () => {
    const html = renderToString(<ThemeProvider primary="#C8A2C8">x</ThemeProvider>);
    expect(html).toContain("<style");
    expect(html).toContain("--vds-brand: #C8A2C8;");
    expect(html).toContain("--vds-gradient-primary:");
  });

  it("renders no style tag without a primary, keeping the prebuilt default", () => {
    expect(renderToString(<ThemeProvider>x</ThemeProvider>)).not.toContain("<style");
  });
});

it("useTheme outside a provider throws a clear error", () => {
  const Broken = () => <>{useTheme().theme}</>;
  expect(() => renderToString(<Broken />)).toThrow("inside <ThemeProvider>");
});
