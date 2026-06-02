/**
 * UK Platform Fixtures
 *
 * This fixture file creates a browser context using the shared context factory
 * and loads a manual storage state file if one exists.
 *
 * Use `test` from this file in UK specs so authenticated sessions can be resumed.
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { test as base, expect } from "@playwright/test";
import { WebActions } from "../../core/webactions/webActions";
import { createContext } from "../shared/contextFactory";
import { HomePagePage } from "../../pageObjectsManagers/uk/homePage/homePage.page";
import { CinemasPage } from "../../pageObjectsManagers/uk/cinemas/cinemas.page";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STORAGE_STATE_PATH = path.resolve(__dirname, "../../tests/uk/state/uk-auth.json");
const BASE_URL = "https://stage-web.ocgtest.uk/";

type UkFixtures = {
  webActions: WebActions;
  homePage: HomePagePage;
  cinemas: CinemasPage;
};

export const test = base.extend<UkFixtures>({
  context: async ({ browser }, use) => {
    const storageStatePath = fs.existsSync(STORAGE_STATE_PATH)
      ? STORAGE_STATE_PATH
      : undefined;

    const context = await createContext(browser, {
      baseURL: BASE_URL,
      storageStatePath,
    });
    await use(context);
    await context.close();
  },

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

  cinemas: async ({ page }, use) => {
    const cinemas = new CinemasPage(page);
    await use(cinemas);
  },
});

export { expect } from "@playwright/test";
