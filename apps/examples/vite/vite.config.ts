import { themeScript } from "violet-kit/server";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    {
      // Applies a stored light/dark choice before first paint, so a reload never flashes the other theme.
      name: "violet-theme-script",
      transformIndexHtml: () => [{ tag: "script", children: themeScript, injectTo: "head-prepend" }],
    },
  ],
});
