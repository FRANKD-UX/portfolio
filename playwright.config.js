import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.js",
  fullyParallel: true,
  workers: 2,
  retries: 0,
  use: {
    baseURL: "http://127.0.0.1:4373",
    headless: true,
    launchOptions: {
      executablePath:
        process.env.CHROME_BIN ||
        (process.env.CI ? undefined : "/usr/bin/google-chrome"),
      args: ["--no-sandbox", "--disable-dev-shm-usage"],
    },
  },
  webServer: {
    command: "PORT=4373 node server.mjs",
    url: "http://127.0.0.1:4373",
    reuseExistingServer: false,
  },
  reporter: [
    ["list"],
    ["html", { open: "never" }],
    ["json", { outputFile: "docs/evolution/test-results.json" }],
  ],
});
