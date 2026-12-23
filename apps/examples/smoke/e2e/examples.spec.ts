import { expect, test, type Page } from "@playwright/test";

/** Violet's default primary as the browser reports it; a recolored button must not use it. */
const DEFAULT_VIOLET = "rgb(107, 73, 233)";

const pageBackground = (page: Page) => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);

test("the whole palette comes from the app's one configured base color", async ({ page }) => {
  const { primary } = test.info().project.metadata as { primary: string };
  await page.goto("/");
  const publish = page.getByRole("button", { name: "Publish" });
  await expect(publish).toBeVisible();

  const brand = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--vds-brand").trim());
  expect(brand.toUpperCase()).toBe(primary); // minifiers may lowercase hex
  const button = await publish.evaluate((el) => {
    const style = getComputedStyle(el);
    return { image: style.backgroundImage, color: style.backgroundColor };
  });
  expect(button.image).toContain("linear-gradient");
  expect(button.color).not.toBe("rgba(0, 0, 0, 0)");
  expect(button.color).not.toBe(DEFAULT_VIOLET);
});

test("a theme choice applies without reload and paints first on the next load, before any app JS runs", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Publish" })).toBeVisible();
  const dark = await pageBackground(page);
  await page.evaluate(() => Object.assign(window, { sameDocument: true }));

  await page.getByText("Light", { exact: true }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.theme)).toBe("light");
  const light = await pageBackground(page);
  expect(light).not.toBe(dark);
  expect(await page.evaluate(() => "sameDocument" in window)).toBe(true);

  // Hold every script file: only the inline head script can run before we look.
  let held = 0;
  await page.route(/\.m?js(\?|$)/, () => void held++);
  await page.reload({ waitUntil: "commit" });
  await page.waitForFunction(() => getComputedStyle(document.documentElement).getPropertyValue("--vds-bg").trim() !== "");
  expect(held).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe("light");
  expect(await pageBackground(page)).toBe(light);
});
