import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  testMatch: "*.spec.mjs",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  use: { ...devices["Pixel 5"], viewport: { width: 375, height: 812 }, baseURL: "http://127.0.0.1:4173/", colorScheme: "dark" },
  webServer: { command: "node tools/serve.mjs", url: "http://127.0.0.1:4173/", reuseExistingServer: !process.env.CI }
});
