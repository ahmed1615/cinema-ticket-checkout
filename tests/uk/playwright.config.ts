import { defineConfig, devices } from "@playwright/test";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  testDir: ".",
  timeout: 300000,
  globalSetup: path.resolve(__dirname, "./global-setup.ts"),
  use: {
    ...devices["Desktop Chrome"],
    headless: false,
    actionTimeout: 30000,
    navigationTimeout: 30000,
    baseURL: process.env.BASE_URL || "https://stage-web.ocgtest.uk/",
    storageState: path.resolve(__dirname, "./state/uk-auth.json"),
  },
  testIgnore: ["**/auth.setup.spec.ts"],
});
