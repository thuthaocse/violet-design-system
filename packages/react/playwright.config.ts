import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  // Locally use the installed Chrome; CI installs Playwright's Chromium (`playwright install chromium`).
  use: process.env.CI ? {} : { channel: "chrome" },
});
