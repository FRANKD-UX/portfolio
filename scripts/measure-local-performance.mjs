import { chromium } from "playwright";
import { writeFile } from "node:fs/promises";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const samples = [];
for (const [width, height] of [
  [390, 844],
  [1440, 900],
])
  for (let run = 0; run < 3; run++)
    for (const [variant, url] of [
      ["before", "http://127.0.0.1:4273/"],
      ["after", "http://127.0.0.1:4374/"],
    ]) {
      const ctx = await browser.newContext({ viewport: { width, height } });
      const page = await ctx.newPage();
      await page.addInitScript(() => {
        window.__perf = { lcp: 0, cls: 0 };
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) window.__perf.lcp = e.startTime;
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((list) => {
          for (const e of list.getEntries())
            if (!e.hadRecentInput) window.__perf.cls += e.value;
        }).observe({ type: "layout-shift", buffered: true });
      });
      await page.goto(url, { waitUntil: "networkidle" });
      const result = await page.evaluate(() => ({
        domContentLoadedMs:
          performance.getEntriesByType("navigation")[0]
            .domContentLoadedEventEnd,
        resourceBytes: performance
          .getEntriesByType("resource")
          .reduce((sum, r) => sum + r.transferSize, 0),
        ...window.__perf,
      }));
      samples.push({ variant, run, viewport: [width, height], ...result });
      await ctx.close();
    }
const median = (values) =>
  values.sort((a, b) => a - b)[Math.floor(values.length / 2)];
let summaries = [];
for (const width of [390, 1440])
  for (const variant of ["before", "after"]) {
    const data = samples.filter(
      (s) => s.variant === variant && s.viewport[0] === width,
    );
    summaries.push({
      width,
      variant,
      medianDOMContentLoadedMs: median(data.map((d) => d.domContentLoadedMs)),
      medianLCPms: median(data.map((d) => d.lcp)),
      medianCLS: median(data.map((d) => d.cls)),
      resourceBytes: data[0].resourceBytes,
    });
  }
await writeFile(
  "docs/evolution/performance-repeated.json",
  JSON.stringify(
    {
      browser: browser.version(),
      method:
        "Three sequential new-context samples per variant and viewport, alternating original preserved source and updated source, local HTTP, no CPU/network throttling. LCP/CLS observed until network idle; no field or Lighthouse claim.",
      summaries,
      samples,
    },
    null,
    2,
  ) + "\n",
);
console.log(JSON.stringify(summaries));
await browser.close();
