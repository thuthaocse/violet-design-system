import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { themeScript } from "../src/theme/storage.js";

// Runs against the built stylesheet: `pnpm build` first.
const styles = readFileSync(new URL("../dist/styles.css", import.meta.url), "utf8");
const ORIGIN = "http://vds.test/";

async function open(page: Page, { script = true } = {}) {
  await page.route(`${ORIGIN}**`, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<!doctype html><html><head>${script ? `<script>${themeScript}</script>` : ""}<style>${styles}</style></head>
        <body><button class="vds-button" data-intent="primary" data-variant="solid-gradient">Publish</button></body></html>`,
    }),
  );
  await page.goto(ORIGIN);
}

const paint = (page: Page, selector: string) =>
  page.locator(selector).evaluate((el) => {
    const style = getComputedStyle(el === document.body ? document.documentElement : el);
    return { image: style.backgroundImage, color: style.backgroundColor };
  });

test("toggling data-theme swaps page and button gradients without reload, over solid fallbacks", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await open(page);
  const darkPage = await paint(page, "body");
  const darkButton = await paint(page, ".vds-button");
  expect(darkPage.image).toMatch(/(linear|radial)-gradient/);
  expect(darkButton.image).toContain("linear-gradient");

  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "light"));
  const lightPage = await paint(page, "body");
  expect(lightPage.image).not.toBe(darkPage.image);
  expect(lightPage.color).not.toBe(darkPage.color);
  for (const { color } of [darkPage, darkButton, lightPage]) expect(color).not.toBe("rgba(0, 0, 0, 0)");
});

test("with no stored choice the OS color scheme decides", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await open(page);
  const system = await paint(page, "body");
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "light"));
  expect((await paint(page, "body")).color).toBe(system.color);
});

test("a stored choice opposite to the OS paints on first load, before any app script", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await open(page);
  await page.evaluate(() => {
    document.documentElement.setAttribute("data-theme", "light");
  });
  const light = await paint(page, "body");
  await page.evaluate(() => localStorage.setItem("vds-theme", "light"));
  await page.reload();
  expect(await page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBe("light");
  expect((await paint(page, "body")).color).toBe(light.color);
});

test("components move only when the person has not asked for reduced motion", async ({ page }) => {
  await open(page);
  const moving = () =>
    page.evaluate(() => {
      document.body.innerHTML = `
        <button class="vds-button">Save</button><div class="vds-toast"></div><div class="vds-toast" data-exiting></div>
        <div class="vds-popover" data-entering></div><div class="vds-tooltip" data-exiting></div>
        <div class="vds-dialog" data-entering></div><div class="vds-drawer" data-exiting></div>
        <div class="vds-tabs__indicator"></div><div class="vds-segmented__indicator"></div><div class="vds-collapse__panel"></div>`;
      return [...document.body.children].map((el) => {
        const { animationName, transitionDuration } = getComputedStyle(el);
        return animationName !== "none" || transitionDuration !== "0s";
      });
    });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  expect(await moving()).toEqual(Array(10).fill(true));
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await moving()).toEqual(Array(10).fill(false));
});

test("a pressed button keeps its full hit area while it shrinks", async ({ page }) => {
  await open(page);
  const hit = await page.locator(".vds-button").evaluate((el: HTMLElement) => {
    el.style.inlineSize = "600px";
    const { left, top, height } = el.getBoundingClientRect();
    el.setAttribute("data-pressed", "true");
    for (const animation of el.getAnimations()) animation.finish();
    return { shrunk: el.getBoundingClientRect().left > left + 5, stillHit: document.elementFromPoint(left + 1, top + height / 2) === el };
  });
  expect(hit).toEqual({ shrunk: true, stillHit: true });
});

test("data-primary recolors the button gradient", async ({ page }) => {
  await open(page);
  const violet = await paint(page, ".vds-button");
  await page.evaluate(() => document.documentElement.setAttribute("data-primary", "orange"));
  expect((await paint(page, ".vds-button")).image).not.toBe(violet.image);
});
