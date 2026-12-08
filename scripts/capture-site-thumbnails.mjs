/** Owner tool: actual browser captures. No illustrative preview is called a screenshot. */
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { LIVE_PAGES } from "../github-pages-data.js";
await mkdir("assets/previews/screenshots", { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_BIN ||
    (existsSync("/usr/bin/google-chrome")
      ? "/usr/bin/google-chrome"
      : undefined),
  args: ["--no-sandbox"],
});
try {
  for (const site of LIVE_PAGES) {
    const captures = [];
    const checkedAt = new Date().toISOString();
    for (const [device, width, height] of [
      ["desktop", 1440, 900],
      ["mobile", 390, 844],
    ]) {
      const context = await browser.newContext({
        viewport: { width, height },
        reducedMotion: "reduce",
      });
      try {
        const page = await context.newPage();
        const response = await page.goto(site.url, {
          waitUntil: "domcontentloaded",
          timeout: 30000,
        });
        await page.waitForTimeout(2000);
        await page.evaluate(() => document.fonts.ready);
        if (!response?.ok() || /404|not found/i.test(await page.title()))
          throw Error("Website unavailable");
        const path = `assets/previews/screenshots/${site.id}-${device}.jpg`;
        await page.screenshot({ path, type: "jpeg", quality: 85 });
        captures.push({
          device,
          width,
          height,
          path,
          caption: `Deployed website · ${width} × ${height} · captured ${checkedAt.slice(0, 10)}`,
        });
      } catch {
        console.log(
          `Capture unavailable: ${site.id} / ${device}. Previous image retained.`,
        );
      } finally {
        await context.close();
      }
    }
    if (captures.length === 2) {
      site.screenshots = captures;
      site.verified = true;
      site.checkedAt = checkedAt;
      site.statusLabel = "Website reachable at capture time";
    }
  }
  await writeFile(
    "github-pages-data.js",
    "/** Owner-reviewed website capture observations; HTTP availability is not functional acceptance. */\nexport const LIVE_PAGES = " +
      JSON.stringify(LIVE_PAGES, null, 2) +
      ";\n",
  );
} finally {
  await browser.close();
}
