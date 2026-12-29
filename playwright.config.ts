import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:5173/stepscalc/";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.pw.ts",
  use: {
    baseURL,
    browserName: "chromium"
  },
  webServer: {
    command: "npm run start -- --host 127.0.0.1",
    url: baseURL,
    reuseExistingServer: !process.env.CI
  }
});
