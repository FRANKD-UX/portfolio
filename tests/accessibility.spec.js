import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [320, 1440])
  test(`reading surfaces accessibility at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const view of [
      "selected",
      "about",
      "credentials",
      "apps",
      "archive",
      "lab",
    ]) {
      await page.goto("/?view=" + view);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations, view).toEqual([]);
    }
  });
test("initial visible H1 and motion preference persist", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1:visible")).toHaveCount(1);
  await page.locator('[data-open="about"]').first().click();
  await page.locator("[data-motion]").selectOption("reduce");
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/reduce-motion/);
});
test("dialog restores the actual originating control", async ({ page }) => {
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator("#lid").click();
  const origin = page.locator('.suitcase-links [data-open="selected"]');
  await origin.click();
  await page.keyboard.press("Escape");
  await expect(origin).toBeFocused();
});
test("navigation remains available while artwork request is stalled", async ({
  page,
}) => {
  let pending;
  await page.route("**/phase3a/layers.json", (r) => {
    pending = r;
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.locator('[data-open="contact"]').first().click();
  await expect(page.getByRole("dialog")).toHaveAccessibleName(
    "You've got mail.",
  );
  await pending.abort();
});
test("normal animation cannot steal focus from a newly opened dialog", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("#lid").click();
  await expect(page.locator("#box")).toHaveAttribute(
    "data-lid-state",
    "opening",
  );
  await page.locator('[data-open="contact"]').first().click();
  await expect(page.getByRole("dialog")).toHaveAccessibleName(
    "You've got mail.",
  );
  await expect(page.locator("#box")).toHaveAttribute("data-lid-state", "open", {
    timeout: 5000,
  });
  expect(
    await page
      .locator("#modalHost")
      .evaluate((e) => e.contains(document.activeElement)),
  ).toBe(true);
});
for (const [width, height] of [
  [844, 390],
  [568, 320],
  [720, 450],
])
  test(`landscape and zoom equivalent ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/?view=selected");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await page.locator('[data-case="light-house"]').click();
    await expect(page.locator(".case-hero h1")).toHaveText("Light House");
    await page.keyboard.press("Escape");
  });

test("closed and opened homepage semantics are accessible", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  let audit = await new AxeBuilder({ page }).analyze();
  expect(audit.violations).toEqual([]);
  await page.locator("#lid").click();
  audit = await new AxeBuilder({ page }).analyze();
  expect(audit.violations).toEqual([]);
});

test("navbar Projects opens the suitcase before project navigation", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("#projectsToggle").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#box")).toHaveAttribute("data-lid-state", "open");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(page.locator(".objects .object").first()).toBeFocused();
});
