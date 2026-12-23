import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom has no CSS.escape; React Aria uses it to look up CSP meta tags when popovers open.
const css = (globalThis.CSS ??= {} as typeof CSS);
css.escape ??= (value: string) => value.replace(/[^a-zA-Z0-9_-]/g, (char) => `\\${char}`);

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.cookie = "vds-theme=; Path=/; Max-Age=0";
  document.documentElement.removeAttribute("data-theme");
});
