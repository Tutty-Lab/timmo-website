import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3077";
export default defineConfig({
  testDir: "tests",
  workers: 2,
  expect: { timeout: 4000 },
  use: {
    baseURL,
    contextOptions: { reducedMotion: "reduce" },
    channel:
      process.env.PW_CHANNEL ||
      (process.platform === "win32" ? "msedge" : undefined),
  },
  webServer: {
    command: "npm run preview",
    url: baseURL,
    reuseExistingServer: true,
  },
});
