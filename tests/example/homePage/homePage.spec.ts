/**
 * Home Page Tests — playwright.dev
 *
 * These tests demonstrate the framework's layered architecture:
 * - Fixtures inject Page Objects (no `new` constructors)
 * - All navigation and actions go through the Page Object
 * - All assertions go through the Assertions class
 * - Test data comes from *.data.ts files (no hardcoded values)
 * - Allure labels provide structured reporting
 *
 * HOW TO ADAPT:
 * 1. Replace `homePage` fixture import with your component
 * 2. Update `getHomePageData()` with your expected values
 * 3. Add/replace assertions in `HomePageAssertions`
 * 4. Update Allure labels (epic/feature/story) to match your app
 */

import { allure } from "allure-playwright";
import { test } from "../../../fixtures/example/playwright.fixtures";
import { HomePageAssertions } from "./homePage.assertions";
import { getHomePageData } from "./homePage.data";
import { getEntitiesForEnvironment } from "../../../config/entities.config";
import { Tags } from "../../../core/tags/tagRegistry";
import { enrichTestMetadata } from "../../../core/allure/allureMetadata";

test.beforeEach(async ({}, testInfo) => {
  await allure.epic("Playwright Agentic Framework");
  await allure.feature("Home Page");
  await enrichTestMetadata(testInfo);
});

test.describe("Home Page — Display", () => {
  test(
    "All structural elements are visible",
    { tag: [Tags.smoke, Tags.display] },
    async ({ homePage, page }) => {
      await allure.story("Structural Display");
      const data = getHomePageData();
      const assertions = new HomePageAssertions(page);

      await homePage.navigateToHome();

      await assertions.expectUrlIsHomePage(data);
      await assertions.expectHeroHeadingContains(data);
      await assertions.expectPageTitleContains(data);
      await assertions.expectNavbarVisible();
      await assertions.expectFooterVisible();
      await assertions.expectGetStartedButtonVisible();
    },
  );
});

test.describe("Home Page — Navigation", () => {
  test(
    "Get started CTA navigates to docs",
    { tag: [Tags.regression, Tags.navigation] },
    async ({ homePage, page }) => {
      await allure.story("CTA Navigation");

      await homePage.navigateToHome();
      await homePage.clickGetStarted();

      // After clicking Get Started, user lands on an intro/install page
      await test.expect(page).toHaveURL(/\/docs\//);
    },
  );

  test(
    "Home Page · Spain · Fecha and Sesiones are disabled before selecting movie/cinema",
    { tag: [Tags.smoke, Tags.validation, Tags.navigation, Tags.example] },
    async ({ homePage, page }) => {
      await allure.story("Spain quick navigator validation state");

      const data = getHomePageData("preprodSpain");
      const assertions = new HomePageAssertions(page);

      await homePage.navigateToHome("preprodSpain");
      await assertions.expectQuickNavigatorDateButtonDisabled();
      await assertions.expectQuickNavigatorSessionsButtonDisabled();

      await homePage.clickQuickNavigatorBuyTicketsButton();
      await assertions.expectSelectMovieCinemaMessageVisible(data);
      await homePage.clickNotificationCloseButton();
      await assertions.expectQuickNavigatorBuyTicketsButtonEnabled();
    },
  );
});

/**
 * Parametrized tests — one test per entity from config/entities.config.ts
 *
 * This pattern allows testing the same behavior across multiple instances
 * (markets, tenants, regions, etc.) without duplicating test code.
 * Add more entities to config/entities.config.ts to expand coverage.
 */
test.describe("Home Page — Parametrized by Entity", () => {
  for (const entity of getEntitiesForEnvironment()) {
    test(
      `Hero heading is visible · ${entity.name}`,
      { tag: [Tags.regression, Tags.display, ...entity.tags] },
      async ({ homePage }) => {
        await allure.story(`Parametrized: ${entity.name}`);

        await homePage.navigateToHome();
        const heading = await homePage.getHeroHeadingText();

        test.expect(heading.length).toBeGreaterThan(0);
      },
    );
  }
});
