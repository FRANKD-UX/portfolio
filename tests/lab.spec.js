import { test, expect } from "@playwright/test";
async function open(page, id) {
  await page.goto("/");
  await page.locator('[data-open="lab"]').click();
  if (id !== "agents") await page.locator(`[data-view="lab:${id}"]`).click();
}
test("agent throttling preserves boundary and permits sequential retry", async ({
  page,
}) => {
  await open(page, "agents");
  await page.locator("#labScenario").selectOption("throttle");
  for (let i = 0; i < 3; i++)
    await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(page.locator(".lab-output")).toContainText("Synthetic HTTP 429");
  await page.getByRole("button", { name: "Retry sequentially" }).click();
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(page.locator(".lab-output")).toContainText(
    "Simulation complete",
  );
});
for (const scenario of ["tests", "security"])
  test(`pipeline ${scenario} failure blocks deployment`, async ({ page }) => {
    await open(page, "pipeline");
    await page.locator("#labScenario").selectOption(scenario);
    for (let i = 0; i < (scenario === "tests" ? 2 : 3); i++)
      await page
        .getByRole("button", { name: "Next step", exact: true })
        .click();
    await expect(
      page.getByRole("button", { name: "Next step", exact: true }),
    ).toBeDisabled();
    await expect(page.locator(".lab-output")).toContainText("blocked");
    await page.getByRole("button", { name: "Reset simulation" }).click();
    await expect(
      page.getByRole("button", { name: "Next step", exact: true }),
    ).toBeEnabled();
  });
test("conceptual incident requires restoration review", async ({ page }) => {
  await open(page, "incident");
  for (let i = 0; i < 3; i++)
    await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Next step", exact: true }),
  ).toBeDisabled();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(page.locator(".lab-output")).toContainText(
    "Simulation complete",
  );
});
