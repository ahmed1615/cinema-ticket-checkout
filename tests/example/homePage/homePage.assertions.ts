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
}
