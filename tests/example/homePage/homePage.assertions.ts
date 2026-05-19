/**
 * Home Page Assertions
 *
 * ARCHITECTURE RULE: This class receives `Page` directly (the only exception
 * to the WebActions-only rule). It uses Playwright's `expect` API for assertions.
 *
 * All assertions must be wrapped in `allure.step()` for report traceability.
 * Naming convention: `expect{What}{Condition}` (e.g., expectNavbarVisible)
 *
 * @see docs/adrs/0009-page-object-architecture-rules.md
 */

import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { allure } from "allure-playwright";
import type { HomePageData } from "./homePage.data";
import { homePageSelectors } from "../../../pageObjectsManagers/example/homePage/homePage.selectors";

export class HomePageAssertions {
  constructor(private readonly page: Page) {}

  /**
   * Assert the page URL matches the expected home URL.
   *
   * @param data - Test data containing the expected URL
   */
  async expectUrlIsHomePage(data: HomePageData): Promise<void> {
    await allure.step("[ASSERT] URL is home page", async () => {
      await expect(this.page).toHaveURL(data.url);
    });
  }

  /**
   * Assert the hero heading contains the expected text.
   *
   * @param data - Test data containing expected heading text
   */
  async expectHeroHeadingContains(data: HomePageData): Promise<void> {
    await allure.step(
      "[ASSERT] Hero heading contains expected text",
      async () => {
        const heading = this.page.locator("h1").first();
        await expect(heading).toContainText(data.heroHeadingContains);
      },
    );
  }

  /**
   * Assert the page title contains the expected string.
   *
   * @param data - Test data containing expected page title
   */
  async expectPageTitleContains(data: HomePageData): Promise<void> {
    await allure.step(
      "[ASSERT] Page title contains expected string",
      async () => {
        await expect(this.page).toHaveTitle(new RegExp(data.pageTitle));
      },
    );
  }

  /**
   * Assert the navbar is visible.
   */
  async expectNavbarVisible(): Promise<void> {
    await allure.step("[ASSERT] Navbar is visible", async () => {
      await expect(this.page.locator(".navbar")).toBeVisible();
    });
  }

  /**
   * Assert the footer is visible.
   */
  async expectFooterVisible(): Promise<void> {
    await allure.step("[ASSERT] Footer is visible", async () => {
      await expect(this.page.locator("footer")).toBeVisible();
    });
  }

  /**
   * Assert the "Get started" CTA button is present and visible.
   */
  async expectGetStartedButtonVisible(): Promise<void> {
    await allure.step("[ASSERT] Get Started button is visible", async () => {
      const button = this.page.locator("a.getStarted_Sjon").first();
      await expect(button).toBeVisible();
    });
  }

  async expectQuickNavigatorDateButtonDisabled(): Promise<void> {
    await allure.step("[ASSERT] Fecha dropdown button is disabled", async () => {
      const dateButton = this.page.locator(
        homePageSelectors.quickNavigatorDateButton,
      );
      await expect(dateButton).toBeVisible({ timeout: 30000 });
      await expect(dateButton).toBeDisabled();
      await expect(dateButton).toHaveAttribute("aria-disabled", "true");
    });
  }

  async expectQuickNavigatorSessionsButtonDisabled(): Promise<void> {
    await allure.step("[ASSERT] Sesiones dropdown button is disabled", async () => {
      const sessionsButton = this.page.locator(
        homePageSelectors.quickNavigatorSessionsButton,
      );
      await expect(sessionsButton).toBeVisible({ timeout: 30000 });
      await expect(sessionsButton).toBeDisabled();
      await expect(sessionsButton).toHaveAttribute("aria-disabled", "true");
    });
  }

  async expectSelectMovieCinemaMessageVisible(data: HomePageData): Promise<void> {
    await allure.step("[ASSERT] Select movie/cinema message is visible", async () => {
      const message = this.page.locator(
        homePageSelectors.quickNavigatorSelectMovieCinemaMessage,
      );
      await expect(message).toBeVisible({ timeout: 30000 });
      await expect(message).toContainText(data.selectMovieCinemaValidationText);
    });
  }

  async expectQuickNavigatorBuyTicketsButtonEnabled(): Promise<void> {
    await allure.step("[ASSERT] Buy Tickets button is enabled", async () => {
      const buyTicketsButton = this.page.locator(
        homePageSelectors.quickNavigatorBuyTicketsButton,
      );
      await expect(buyTicketsButton).toBeVisible({ timeout: 30000 });
      await expect(buyTicketsButton).toBeEnabled();
      await expect(buyTicketsButton).toHaveAttribute("aria-disabled", "false");
    });
  }
}
