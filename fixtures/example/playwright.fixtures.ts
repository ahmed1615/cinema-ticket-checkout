/**
 * Example Platform Fixtures
 *
 * Provides dependency injection for all Page Object classes used in the example specs.
 * Import `test` from this file — NEVER from '@playwright/test' directly.
 *
 * HOW TO CUSTOMIZE:
 * 1. Import your new Page Objects at the top
 * 2. Add corresponding entries to `ExampleFixtures` type
 * 3. Add a fixture definition inside `test = base.extend<ExampleFixtures>({...})`
 *
 * @see https://playwright.dev/docs/test-fixtures
 */

import { test as base } from "@playwright/test";
import { WebActions } from "../../core/webactions/webActions";
import { createContext } from "../shared/contextFactory";
import { getExampleConfig } from "../../config/environments";
import { HomePagePage } from "../../pageObjectsManagers/example/homePage/homePage.page";

type ExampleFixtures = {
  /** Raw WebActions wrapper — inject when you need low-level browser control */
  webActions: WebActions;
  /** Home page Page Object */
  homePage: HomePagePage;
};

export const test = base.extend<ExampleFixtures>({
  // Override the default context with our factory
  // Add storageStatePath here when you need authenticated sessions
  context: async ({ browser }, use) => {
    const env = process.env.TEST_ENV;
    const config = getExampleConfig(env);
    const context = await createContext(browser, {
      baseURL: config.baseUrl,
      locale: config.locale ?? "en-US",
    });
    await use(context);
    await context.close();
  },

  // Derive page from the overridden context
  page: async ({ context }, use) => {
    const page = await context.newPage();
    await use(page);
    await page.close();
  },

  webActions: async ({ page }, use) => {
    const webActions = new WebActions(page);
    await use(webActions);
  },

  homePage: async ({ page }, use) => {
    const homePage = new HomePagePage(page);
    await use(homePage);
  },
});

export { expect } from "@playwright/test";
