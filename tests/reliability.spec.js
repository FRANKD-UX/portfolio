import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
async function contact(page) {
  await page.goto("/");
  await page.evaluate(() =>
    document.querySelector('[data-open="contact"]').click(),
  );
}
test("dialog contains keyboard and programmatic focus, Escape restores origin", async ({
  page,
}) => {
  await contact(page);
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAccessibleName("You've got mail.");
  await expect(page.locator("#stage")).toHaveJSProperty("inert", true);
  for (let n = 0; n < 15; n++) {
    await page.keyboard.press(n % 3 ? "Tab" : "Shift+Tab");
    expect(
      await dialog.evaluate((e) => e.contains(document.activeElement)),
    ).toBe(true);
  }
  await page.evaluate(() => document.querySelector("#homeBtn").focus());
  expect(await dialog.evaluate((e) => e.contains(document.activeElement))).toBe(
    true,
  );
  await page.keyboard.press("Escape");
  await expect(page.locator("#stage")).toHaveJSProperty("inert", false);
  await expect(page.locator("#overlay")).toHaveAttribute("aria-hidden", "true");
});
for (const failure of ["manifest", "image", "malformed", "timeout"])
  test(`artwork ${failure} leaves navigation usable`, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route(
      failure === "image" ? "**/phase3a/phone.webp" : "**/phase3a/layers.json",
      (route) =>
        failure === "malformed"
          ? route.fulfill({ json: {} })
          : failure === "timeout"
            ? route.fulfill({ status: 500 })
            : route.abort(),
    );
    await page.goto("/");
    await expect(page.locator("#artworkNotice")).toBeVisible();
    await page.locator("#lid").click();
    await expect(page.locator("#box")).toHaveAttribute(
      "data-lid-state",
      "open",
      { timeout: 5000 },
    );
    for (const key of [
      "contact",
      "about",
      "projects",
      "apps",
      "camera",
      "swatch",
      "brand",
    ]) {
      await page.evaluate(
        (key) => document.querySelector(`[data-open="${key}"]`).click(),
        key,
      );
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.keyboard.press("Escape");
    }
    expect(errors).toEqual([]);
  });
test("reduced motion settles lid instantly and rapid actions remain stable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("#lid").click();
  await expect(page.locator("#box")).toHaveAttribute("data-lid-state", "open");
  await page.evaluate(() => {
    for (let i = 0; i < 20; i++) document.querySelector("#rebox").click();
  });
  await expect(page.locator("#box")).toHaveAttribute(
    "data-lid-state",
    "closed",
  );
  await page.locator("#lid").click();
  await expect(page.locator("#box")).toHaveAttribute("data-lid-state", "open");
});
test("contact automated accessibility", async ({ page }) => {
  await contact(page);
  const results = await new AxeBuilder({ page }).include("#overlay").analyze();
  expect(results.violations).toEqual([]);
});
for (const [width, height] of [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1440, 900],
  [1920, 1080],
])
  test(`scene geometry and profile ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const view = await page.evaluate(() => window.__stageView);
    expect(view.scale).toBe(Math.min(width / view.width, height / view.height));
    await page.locator(view.mobile ? "#portraitOpen" : "#lid").click();
    await expect(page.locator("#box")).toHaveAttribute(
      "data-lid-state",
      "open",
    );
    for (const key of [
      "about",
      "projects",
      "apps",
      "camera",
      "swatch",
      "brand",
    ]) {
      await page
        .locator(
          `${view.mobile ? ".portrait-ui__actions" : ".objects"} [data-open="${key}"]`,
        )
        .click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.keyboard.press("Escape");
    }
    await page.evaluate(() =>
      document.querySelector('[data-open="about"]').click(),
    );
    for (const name of [
      "Overview",
      "Experience",
      "Certifications",
      "Skills",
      "Education",
    ]) {
      await page.getByRole("button", { name, exact: true }).first().click();
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  });

test("normal opening and closing are guarded during repeated interaction", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("#lid").click();
  await expect(page.locator("#box")).toHaveAttribute(
    "data-lid-state",
    "opening",
  );
  await page.evaluate(() => {
    for (let i = 0; i < 10; i++) {
      document.querySelector("#lid").click();
      document.querySelector("#rebox").click();
    }
  });
  await expect(page.locator("#box")).toHaveAttribute("data-lid-state", "open", {
    timeout: 5000,
  });
  await page.locator("#rebox").evaluate((e) => e.click());
  await expect(page.locator("#box")).toHaveAttribute(
    "data-lid-state",
    "closing",
  );
  await expect(page.locator("#box")).toHaveAttribute(
    "data-lid-state",
    "closed",
    { timeout: 5000 },
  );
  await expect(page.locator("#lid")).toBeEnabled();
});

test("short portrait suitcase links keep the close button clear", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("#portraitOpen").click();
  await page.locator('.portrait-ui__actions [data-open="lab"]').click();
  await expect(page.getByRole("dialog")).toHaveAccessibleName(
    "Agentic engineering workflow",
  );
  await page.keyboard.press("Escape");
  await page.locator("#portraitClose").click();
  await expect(page.locator("#box")).toHaveAttribute(
    "data-lid-state",
    "closed",
  );
  await expect(page.locator(".portrait-ui__actions")).toBeHidden();
});

for (const [width, height] of [
  [1440, 900],
  [1024, 768],
  [390, 844],
])
  test(`project shortcuts stay inside the open suitcase at ${width}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const mobile = await page.evaluate(() => window.__stageView.mobile);
    const shortcuts = page.locator(
      mobile ? ".portrait-ui__actions" : ".suitcase-links",
    );
    await expect(
      page.locator(
        ".discovery-nav, .static-access, .scene-intro, .portrait-shortcuts",
      ),
    ).toHaveCount(0);
    await expect(shortcuts.locator('[data-open="selected"]')).toBeDisabled();
    await page.locator(mobile ? "#portraitOpen" : "#lid").click();
    for (const key of ["selected", "lab", "archive"]) {
      await shortcuts.locator(`[data-open="${key}"]`).click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.keyboard.press("Escape");
    }
    await page.locator(mobile ? "#portraitClose" : "#rebox").click();
    await expect(page.locator("#box")).toHaveAttribute(
      "data-lid-state",
      "closed",
    );
    await expect(shortcuts.locator('[data-open="selected"]')).toBeDisabled();
  });
