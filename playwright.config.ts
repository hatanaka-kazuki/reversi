import { defineConfig } from "@playwright/test";
const baseURL = "http://localhost:4173" + (process.env.BASE_PATH || "/");
export default defineConfig({
  testDir: "tests/e2e",
  use: { baseURL },
  webServer: {
    command: "pnpm preview --host localhost --strictPort",
    url: baseURL,
  },
  projects: [
    { name: "desktop", use: { browserName: "chromium" } },
    {
      name: "mobile",
      use: {
        browserName: "webkit",
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      },
    },
  ],
});
