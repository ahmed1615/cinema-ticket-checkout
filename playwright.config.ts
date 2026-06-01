import { defineConfig, devices } from "@playwright/test";
import * as dotenv from "dotenv";
import { testPlanFilter } from "allure-playwright/dist/testplan.js";

// Load environment variables from .env file
dotenv.config();

const _tp = testPlanFilter();

export default defineConfig({
  /**
   * Allure TestPlan filtering.
   * When ALLURE_TESTPLAN_PATH env var is set, only tests listed in the
   * testplan.json are executed. Otherwise no filtering is applied.
   * Usage: ALLURE_TESTPLAN_PATH=./testplan.json npx playwright test
   */
  grep: _tp,

  name: "Playwright Agentic Framework",

  // Global timeout per test
  timeout: 60000,

  // Output directory for videos, screenshots, and traces
  outputDir: ".allure/playwright-artifacts",

  // Fail the build if tests are accidentally left as .only
  forbidOnly: !!process.env.CI,

  // Retry failed tests in CI
  retries: process.env.CI ? 1 : 0,

  // Parallel workers (default: number of CPU cores)
  workers: process.env.CI ? 4 : undefined,

  // Global reporter configuration
  // IMPORTANT: Never pass --reporter on CLI — it replaces this config entirely
  reporter: [
    ["list"],
    [
      "allure-playwright",
      {
        detail: true,
        outputFolder: ".allure/results",
        suiteTitle: true,
        links: {
          issue: {
            nameTemplate: "{title}",
            urlTemplate: "https://your-jira.atlassian.net/browse/{name}",
          },
          tms: {
            nameTemplate: "{title}",
            urlTemplate: "https://your-jira.atlassian.net/browse/{name}",
          },
        },
      },
    ],
  ],

  use: {
    headless: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",
    actionTimeout: 30000,
    navigationTimeout: 30000,
    viewport: { width: 1280, height: 720 },
    locale: "en-US",
  },

  projects: [
    // ─── Example Platform ─────────────────────────────────────────
    {
      name: "Playwright Agentic Framework",
      testDir: "./tests/example",
      use: {
        ...devices["Desktop Chrome"],
        baseURL: process.env.BASE_URL || "https://preprod-web.ocgtest.es/",
      },
    },

    // ─── UK Authentication Setup ──────────────────────────────────
    {
      name: "UK Auth Setup",
      testDir: "./tests/uk",
      testMatch: ["**/auth.setup.spec.ts"],
      use: {
        ...devices["Desktop Chrome"],
        baseURL: process.env.BASE_URL || "https://stage-web.ocgtest.uk/",
        headless: false,
      },
    },

    {
      name: "UK Tests",
      testDir: "./tests/uk",
      testIgnore: ["**/auth.setup.spec.ts"],
      use: {
        ...devices["Desktop Chrome"],
        baseURL: process.env.BASE_URL || "https://stage-web.ocgtest.uk/",
        storageState: "tests/uk/state/uk-auth.json",
      },
    },

    // ─── Add more platforms here ──────────────────────────────────
    // {
    //   name: 'My App — Staging',
    //   testDir: './tests/my-app',
    //   use: {
    //     ...devices['Desktop Chrome'],
    //     baseURL: 'https://staging.my-app.com',
    //   },
    // },
  ],
});
