import { test, expect } from "@playwright/test";
import fs from "node:fs";
import crypto from "node:crypto";
const sizes = [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1440, 900],
  [1920, 1080],
];
for (const [width, height] of sizes)
  test(`visual identity ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForFunction(
      () => !document.body.classList.contains("artwork-pending"),
    );
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${width}-closed.png`, {
      maxDiffPixelRatio: 0.015,
      animations: "disabled",
    });
    const mobile = await page.evaluate(() => window.__stageView.mobile);
    await page.locator(mobile ? "#portraitOpen" : "#lid").click();
    await expect(page.locator("#box")).toHaveAttribute(
      "data-lid-state",
      "open",
    );
    await page.mouse.move(0, 0);
    await expect(page).toHaveScreenshot(`${width}-open.png`, {
      maxDiffPixelRatio: 0.015,
      animations: "disabled",
    });
    const manifest = JSON.parse(
      fs.readFileSync("assets/scenes/phase3a/layers.json", "utf8"),
    );
    if (!mobile)
      for (const [name, { bounds }] of Object.entries(manifest)) {
        const actual = await page
          .locator(".object--" + name)
          .evaluate((e) => [
            e.style.left,
            e.style.top,
            e.style.width,
            e.style.height,
          ]);
        expect(actual).toEqual([
          bounds[0] + "px",
          bounds[1] + "px",
          bounds[2] - bounds[0] + "px",
          bounds[3] - bounds[1] + "px",
        ]);
      }
  });
test("every original artwork and coordinate manifest remains unchanged", () => {
  const inventory = JSON.parse(
    fs.readFileSync("docs/evolution/source-inventory.json", "utf8"),
  );
  for (const file of inventory.filter((f) => f.path.startsWith("assets/"))) {
    expect(
      crypto
        .createHash("sha256")
        .update(fs.readFileSync(file.path))
        .digest("hex"),
      file.path,
    ).toBe(file.sha256);
  }
});
