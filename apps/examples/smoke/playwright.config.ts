import { join } from "node:path";
import { defineConfig } from "@playwright/test";
import { SMOKE_DIR } from "./paths.mjs";

const VITE = "http://127.0.0.1:4173";
const NEXT = "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "e2e",
  // Locally use the installed Chrome; CI installs Playwright's Chromium.
  use: process.env.CI ? {} : { channel: "chrome" },
  projects: [
    // `primary` is what each app configures: violet.config.json (Vite) and <ThemeProvider primary> (Next).
    { name: "vite", use: { baseURL: VITE }, metadata: { primary: "#0F766E" } },
    { name: "next", use: { baseURL: NEXT }, metadata: { primary: "#E11D48" } },
  ],
  webServer: [
    { command: "npm run preview -- --port 4173 --strictPort --host 127.0.0.1", cwd: join(SMOKE_DIR, "vite"), url: VITE },
    { command: "npm start -- -p 3100 -H 127.0.0.1", cwd: join(SMOKE_DIR, "next"), url: NEXT },
  ],
});
