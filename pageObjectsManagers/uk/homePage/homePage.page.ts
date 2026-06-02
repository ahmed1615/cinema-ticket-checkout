/**
 * Home Page — UK Odeon homepage Page Object.
 *
 * ARCHITECTURE RULE: This class MUST only call WebActions methods.
 * NEVER access this.page directly — all Playwright interactions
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

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async navigateToHome(url?: string, env = "stageUK"): Promise<void> {
    await allure.step("[NAV] Navigate to UK Home Page", async () => {
      const targetUrl =
        url ?? process.env.BASE_URL ?? getExampleUrls(env).home ??
        "https://stage-web.ocgtest.uk/";
      await this.webActions.navigateTo(targetUrl);
    });
  }

  async getPageTitle(): Promise<string> {
    return await allure.step("[DATA] Get page title", async () => {
      return await this.webActions.getPageTitle();
    });
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] UK home page loaded", async () => {
      await this.webActions.waitForVisible(homePageSelectors.root, 30000, "homeRoot");
    });
  }

  async waitForAuthenticatedHomePage(timeout = 300000): Promise<boolean> {
    return await allure.step(
      "[WAIT] Wait for authenticated Odeon home page",
      async () => {
        try {
          await this.webActions.waitForVisible(
            homePageSelectors.topFilmsSection,
            timeout,
            "topFilmsSection",
          );
          await this.webActions.waitForVisible(
            homePageSelectors.helloThereHeading,
            timeout,
            "helloThereHeading",
          );
          await this.webActions.waitForVisible(
            homePageSelectors.bookAFilmSection,
            timeout,
            "bookAFilmSection",
          );
          return true;
        } catch (error) {
          const currentUrl = this.webActions.getCurrentUrl();
          const pageTitle = await this.webActions.getPageTitle();

          if (/cloudflareaccess\.com/i.test(currentUrl) ||
              /Cloudflare Access/i.test(pageTitle)) {
            throw new Error(
              `Cloudflare authentication still active after ${timeout / 1000}s. Current URL: ${currentUrl}`,
            );
          }

          return false;
        }
      },
    );
  }

  async isTopFilmsSectionVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check Top Films section visibility",
      async () => {
        return await this.webActions.isVisible(
          homePageSelectors.topFilmsSection,
        );
      },
    );
  }

  async isHelloThereHeadingVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check Hello There heading visibility",
      async () => {
        return await this.webActions.isVisible(
          homePageSelectors.helloThereHeading,
        );
      },
    );
  }

  async isBookAFilmSectionVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check Book a film section visibility",
      async () => {
        return await this.webActions.isVisible(
          homePageSelectors.bookAFilmSection,
        );
      },
    );
  }

  async isSelectCinemaButtonVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check Select a cinema button visibility",
      async () => {
        return await this.webActions.isVisible(
          homePageSelectors.selectCinemaButton,
        );
      },
    );
  }

  async isSelectFilmButtonVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check Select a film button visibility",
      async () => {
        return await this.webActions.isVisible(
          homePageSelectors.selectFilmButton,
        );
      },
    );
  }

  async isSelectDateButtonVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check Select a date button visibility",
      async () => {
        return await this.webActions.isVisible(
          homePageSelectors.selectDateButton,
        );
      },
    );
  }

  async isSelectTimeButtonVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check Select a time button visibility",
      async () => {
        return await this.webActions.isVisible(
          homePageSelectors.selectTimeButton,
        );
      },
    );
  }

  async isSearchButtonVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check Search button visibility",
      async () => {
        return await this.webActions.isVisible(
          homePageSelectors.searchButton,
        );
      },
    );
  }

  async clickSelectCinema(): Promise<void> {
    await allure.step("[ACT] Click Select a cinema button", async () => {
      await this.webActions.waitForVisible(
        homePageSelectors.selectCinemaButton,
        20000,
        "selectCinemaButton",
      );
      await this.webActions.click(
        homePageSelectors.selectCinemaButton,
        "selectCinemaButton",
      );
    });
  }

  async clickSelectFilm(): Promise<void> {
    await allure.step("[ACT] Click Select a film button", async () => {
      await this.webActions.waitForVisible(
        homePageSelectors.selectFilmButton,
        20000,
        "selectFilmButton",
      );
      await this.webActions.click(
        homePageSelectors.selectFilmButton,
        "selectFilmButton",
      );
    });
  }

  async clickSelectDate(): Promise<void> {
    await allure.step("[ACT] Click Select a date button", async () => {
      await this.webActions.waitForVisible(
        homePageSelectors.selectDateButton,
        20000,
        "selectDateButton",
      );
      await this.webActions.click(
        homePageSelectors.selectDateButton,
        "selectDateButton",
      );
    });
  }

  async clickSelectTime(): Promise<void> {
    await allure.step("[ACT] Click Select a time button", async () => {
      await this.webActions.waitForVisible(
        homePageSelectors.selectTimeButton,
        20000,
        "selectTimeButton",
      );
      await this.webActions.click(
        homePageSelectors.selectTimeButton,
        "selectTimeButton",
      );
    });
  }

  async clickSearch(): Promise<void> {
    await allure.step("[ACT] Click Search button", async () => {
      await this.webActions.waitForVisible(
        homePageSelectors.searchButton,
        20000,
        "searchButton",
      );
      await this.webActions.click(
        homePageSelectors.searchButton,
        "searchButton",
      );
    });
  }

  async gotoCinemas(): Promise<void> {
    await allure.step("[NAV] Go to Cinemas", async () => {
      await this.webActions.waitForVisible(
        homePageSelectors.cinemasNavLink,
        20000,
        "cinemasNavLink",
      );
      await this.webActions.click(
        homePageSelectors.cinemasNavLink,
        "cinemasNavLink",
      );
    });
  }

  async isFooterVisible(): Promise<boolean> {
    return await allure.step("[WAIT] Check footer visibility", async () => {
      return await this.webActions.isVisible(homePageSelectors.footer);
    });
  }
}
