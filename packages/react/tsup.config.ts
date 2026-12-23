import { defineConfig } from "tsup";

const shared = {
  format: "esm" as const,
  dts: true,
  sourcemap: true,
  target: "es2022",
  external: ["react", "react-dom", "react/jsx-runtime", "@lilac/tokens", "react-aria-components"],
};

export default defineConfig([
  // Components and hooks run on the client; the directive lets Next.js server components import them.
  { ...shared, entry: { index: "src/index.ts" }, banner: { js: '"use client";' }, clean: true },
  // Server-safe helpers: the blocking theme script and cookie parsing, no hooks.
  { ...shared, entry: { server: "src/server.ts" }, clean: false },
]);
