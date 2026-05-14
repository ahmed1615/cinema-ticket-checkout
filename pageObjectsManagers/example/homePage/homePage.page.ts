/**
 * Home Page — Page Object for playwright.dev/
 *
 * ARCHITECTURE RULE: This class MUST only call WebActions methods.
 * NEVER access `this.page` directly — all Playwright interactions
 * go through the WebActions layer.
 *
 * @see docs/adrs/0009-page-object-architecture-rules.md
 */

import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { homePageSelectors } from "./homePage.selectors";
import { getExampleUrls } from "../../../config/urls";

export class HomePagePage {
  private readonly webActions: WebActions;

  /**
   * @param page - Playwright Page instance (injected by fixture)
   */
  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  /**
   * Navigate to the home page.
   *
   * @param env - Optional environment override
   */
  async navigateToHome(env?: string): Promise<void> {
    await allure.step("[NAV] Navigate to Home Page", async () => {
      const { home } = getExampleUrls(env);
      await this.webActions.navigateTo(home);
    });
  }

  /**
   * Navigate to the docs/intro page.
   *
   * @param env - Optional environment override
   */
  async navigateToDocs(env?: string): Promise<void> {
    await allure.step("[NAV] Navigate to Docs", async () => {
      const { docs } = getExampleUrls(env);
      await this.webActions.navigateTo(docs);
    });
  }

  /**
   * Click the "Get started" CTA button on the hero section.
   */
  async clickGetStarted(): Promise<void> {
    await allure.step("[ACT] Click Get Started button", async () => {
      await this.webActions.click(homePageSelectors.heroGetStartedButton);
    });
  }

  /**
   * Get the main hero heading text (h1).
   *
   * @returns The h1 text content
   */
  async getHeroHeadingText(): Promise<string> {
    return await allure.step("[DATA] Get hero heading text", async () => {
      return await this.webActions.getText(homePageSelectors.heroHeading);
    });
  }

  /**
   * Check if the navbar is visible.
   *
   * @returns true if the navbar is visible
   */
  async isNavbarVisible(): Promise<boolean> {
    return await allure.step("[WAIT] Check navbar visibility", async () => {
      return await this.webActions.isVisible(homePageSelectors.navbar);
    });
  }

  /**
   * Check if the footer is visible.
   *
   * @returns true if the footer is visible
   */
  async isFooterVisible(): Promise<boolean> {
    return await allure.step("[WAIT] Check footer visibility", async () => {
      return await this.webActions.isVisible(homePageSelectors.footer);
    });
  }

  /**
   * Check if the GitHub link in the navbar is visible.
   *
   * @returns true if the GitHub link is visible
   */
  async isGithubLinkVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check GitHub link visibility",
      async () => {
        return await this.webActions.isVisible(homePageSelectors.githubLink);
      },
    );
  }
}
