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

  /**
   * Click Spain quick navigator buy tickets button.
   */
  async clickQuickNavigatorBuyTicketsButton(): Promise<void> {
    await allure.step("[ACT] Click quick navigator Buy Tickets button", async () => {
      await this.webActions.waitForVisible(
        homePageSelectors.quickNavigatorBuyTicketsButton,
        20000,
        "quickNavigatorBuyTicketsButton",
      );
      await this.webActions.click(
        homePageSelectors.quickNavigatorBuyTicketsButton,
        "quickNavigatorBuyTicketsButton",
      );
    });
  }

  /**
   * Click notification close button (X).
   */
  async clickNotificationCloseButton(): Promise<void> {
    await allure.step("[ACT] Click notification close button", async () => {
      await this.webActions.waitForVisible(
        homePageSelectors.notificationCloseButton,
        20000,
        "notificationCloseButton",
      );
      await this.webActions.click(
        homePageSelectors.notificationCloseButton,
        "notificationCloseButton",
      );
    });
  }

  async goToCines(): Promise<void> {
    await allure.step("[NAV] Go to Cines", async () => {
      await this.webActions.click(homePageSelectors.cinesNavLink, "cinesNavLink");
    });
  }

  async goToPeliculas(): Promise<void> {
    await allure.step("[NAV] Go to Peliculas", async () => {
      await this.webActions.click(
        homePageSelectors.peliculasNavLink,
        "peliculasNavLink",
      );
    });
  }

  async goToPromociones(): Promise<void> {
    await allure.step("[NAV] Go to Promociones", async () => {
      await this.webActions.click(
        homePageSelectors.promocionesNavLink,
        "promocionesNavLink",
      );
    });
  }

  async goToExperiencias(): Promise<void> {
    await allure.step("[NAV] Go to Experiencias", async () => {
      await this.webActions.click(
        homePageSelectors.experienciasNavLink,
        "experienciasNavLink",
      );
    });
  }

  async goToProgramas(): Promise<void> {
    await allure.step("[NAV] Go to Programas", async () => {
      await this.webActions.click(
        homePageSelectors.programasNavLink,
        "programasNavLink",
      );
    });
  }

  async goToBonos(): Promise<void> {
    await allure.step("[NAV] Go to Bonos", async () => {
      await this.webActions.click(homePageSelectors.bonosNavLink, "bonosNavLink");
    });
  }

  async goToIniciaSesion(): Promise<void> {
    await allure.step("[NAV] Go to Inicia sesion", async () => {
      await this.webActions.click(
        homePageSelectors.iniciaSesionButton,
        "iniciaSesionButton",
      );
    });
  }

  async goToRegistrate(): Promise<void> {
    await allure.step("[NAV] Go to Registrate", async () => {
      await this.webActions.click(
        homePageSelectors.registrateButton,
        "registrateButton",
      );
    });
  }
}
