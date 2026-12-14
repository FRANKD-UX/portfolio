import { test, expect } from "@playwright/test";
import { PROJECTS } from "../portfolio-data.js";
test("project direct entry, refresh, back and forward restore overlays", async ({
  page,
}) => {
  await page.goto("/portfolio/?view=selected");
  await expect(page.getByRole("dialog")).toHaveAccessibleName("Selected work");
  await page.locator('[data-case="light-house"]').click();
  await expect(page).toHaveURL(/\/portfolio\/projects\/light-house\/$/);
  await expect(page.locator(".case-hero h1")).toHaveText("Light House");
  await page.reload();
  await expect(page.locator(".case-hero h1")).toHaveText("Light House");
  await page.goBack();
  await expect(page.getByRole("dialog")).toHaveAccessibleName("Selected work");
  await page.goForward();
  await expect(page.locator(".case-hero h1")).toHaveText("Light House");
  await page.keyboard.press("Escape");
  await expect(page.locator("#overlay")).toHaveAttribute("aria-hidden", "true");
  await page.goBack();
  await expect(page.locator(".case-hero h1")).toHaveText("Light House");
});
test("return to project list restores card focus", async ({ page }) => {
  await page.goto("/?view=projects");
  await page.locator('[data-case="light-house"]').click();
  await page.locator('[data-view="projects"]').last().click();
  await expect(page.locator('[data-case="light-house"]')).toBeFocused();
});
test("invalid identifier recovers to selected work", async ({ page }) => {
  await page.goto("/portfolio/?project=does-not-exist");
  await expect(page.getByRole("dialog")).toHaveAccessibleName("Selected work");
  await expect(page.locator("#toast")).toContainText("unavailable");
});
test("summaries are crawlable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4373/portfolio/projects/light-house/");
  await expect(page.locator("#staticSummary h1")).toHaveText("Light House");
  await expect(page.locator("#staticSummary")).toContainText("planned");
  await context.close();
});
test("every study renders with evidence and loaded diagrams", async ({
  page,
}) => {
  const errors = [],
    failed = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) failed.push(r.url());
  });
  for (const p of PROJECTS) {
    await page.goto(`/portfolio/projects/${p.id}/`);
    await expect(page.locator(".case-hero h1")).toHaveText(p.name);
    await expect(page.locator(".case-meta")).toContainText("My contribution");
    await expect(page.locator("#case-outcome")).toContainText(p.evidence);
    await page.locator("#caseScroll img").evaluateAll((imgs) =>
      Promise.all(
        imgs.map((i) => {
          i.loading = "eager";
          return i.decode();
        }),
      ),
    );
  }
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
});
test("gallery includes desktop and mobile previews for each website", async ({
  page,
}) => {
  await page.goto("/?view=apps");
  const siteIds = [
    "skycakes",
    "sheai-global-academy",
    "botha-copo-attorneys",
    "nomanova",
    "ubuntu-quest",
    "fatu-ed",
    "maximo-security",
    "spinbaq",
  ];
  await expect(page.locator(".device-row")).toHaveCount(siteIds.length);
  for (const id of siteIds) {
    await page.locator(`[data-live="${id}"]`).click();
    await expect(page.locator(".website-screenshots img")).toHaveCount(2);
    await expect(
      page.locator(".website-screenshots__phone img"),
    ).toHaveAttribute("alt", /deployed mobile homepage$/);
    await expect(
      page.locator(".website-screenshots figure > img"),
    ).toHaveAttribute("alt", /deployed desktop homepage$/);
    await page
      .locator(".website-screenshots img")
      .evaluateAll((imgs) => Promise.all(imgs.map((i) => i.decode())));
    await page.goBack();
    await expect(page.locator(".device-row")).toHaveCount(siteIds.length);
  }
});
for (const { width, height, view, shortcut } of [
  { width: 1440, height: 900, view: "apps", shortcut: "#objects" },
  {
    width: 390,
    height: 844,
    view: "live:skycakes",
    shortcut: "#portraitActions",
  },
]) {
  test(`closing a direct ${view} link reveals the open suitcase`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto(`/portfolio/?view=${view}`);
    await page
      .getByRole("button", { name: /^(Close camera viewer|Close)$/ })
      .click();
    await expect(page.getByRole("dialog")).not.toBeVisible();
    await expect(page.locator("#box")).toHaveAttribute(
      "data-lid-state",
      "open",
    );
    const galleryShortcut = page.locator(`${shortcut} [data-open="apps"]`);
    await expect(galleryShortcut).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toHaveAccessibleName(
      "Public websites viewer",
    );
    await page.keyboard.press("Escape");
    await expect(galleryShortcut).toBeFocused();
  });
}
test("archive searches include coursework and retain investigations", async ({
  page,
}) => {
  await page.goto("/?view=archive");
  await page.getByRole("searchbox").fill("smartolt");
  await expect(page.locator(".archive-item:visible")).toHaveCount(1);
  await page.getByRole("searchbox").fill("coursework");
  expect(await page.locator(".archive-item:visible").count()).toBeGreaterThan(
    3,
  );
});

test("public links use HTTPS and safe new-window relationships", async ({
  page,
}) => {
  for (const view of ["about", "contact", "apps", "selected", "archive"]) {
    await page.goto("/?view=" + view);
    const links = await page
      .locator('#modalHost a[target="_blank"]')
      .evaluateAll((es) => es.map((e) => ({ href: e.href, rel: e.rel })));
    for (const link of links) {
      expect(link.href).toMatch(/^https:\/\//);
      expect(link.rel).toContain("noopener");
      expect(link.rel).toContain("noreferrer");
    }
  }
});

test("unknown static project path uses a real 404 with usable recovery", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const response = await page.goto("/portfolio/projects/unknown-project/");
  expect(response.status()).toBe(404);
  await expect(page.getByRole("dialog")).toHaveAccessibleName("Selected work");
  expect(errors).toEqual([]);
});

test("static index survives a failed application module", async ({ page }) => {
  await page.route("**/app.js", (r) => r.abort());
  await page.goto("/portfolio/");
  await page.getByRole("link", { name: "Project index", exact: true }).click();
  await expect(page.locator("h1")).toHaveText("Project index");
  await page.getByRole("link", { name: "Light House", exact: true }).click();
  await expect(page.locator("#staticSummary h1")).toHaveText("Light House");
});

test("Nomanova links bypass stale unversioned project data", async ({
  page,
}) => {
  await page.route(
    /\/(?:portfolio-data|github-pages-data)\.js$/,
    async (route) => {
      const response = await route.fetch();
      await route.fulfill({
        response,
        body: (await response.text()).replaceAll(
          "https://nomanova.co.za/",
          "https://nomanova.vercel.app/",
        ),
      });
    },
  );
  await page.goto("/portfolio/?view=live:nomanova");
  await expect(
    page.getByRole("link", { name: "View website", exact: true }),
  ).toHaveAttribute("href", "https://nomanova.co.za/");
  await page
    .getByRole("button", { name: "Read case study", exact: true })
    .click();
  await expect(
    page.getByRole("link", { name: "View live website", exact: true }),
  ).toHaveAttribute("href", "https://nomanova.co.za/");
  await page.reload();
  await expect(
    page.getByRole("link", { name: "View live website", exact: true }),
  ).toHaveAttribute("href", "https://nomanova.co.za/");
});
