/**
 * Promotions Page — Page Object for Promotions/Offers Landing
 *
 * Handles interactions with the promotions and competitions landing page.
 * Manages filter selection, offer navigation, and offer data retrieval.
 */

import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { promocionesSelectors } from "./promociones.selectors";

export class PromocionesPage {
  private readonly webActions: WebActions;

  /**
   * @param page - Playwright Page instance (injected by fixture)
   */
  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  /**
   * Wait for the promotions page to be fully loaded.
   */
  async waitForPageLoaded(timeout: number = 20000): Promise<void> {
    await allure.step("[WAIT] Wait for promotions page loaded", async () => {
      await this.webActions.waitForVisible(
        promocionesSelectors.pageWrapper,
        timeout,
        "promotionsPageWrapper",
      );

      await this.webActions.waitForVisible(
        promocionesSelectors.filtersSection,
        timeout,
        "filtersSection",
      );
    });
  }

  /**
   * Check if the page main wrapper is visible.
   */
  async isPageVisible(): Promise<boolean> {
    return await allure.step("[WAIT] Check promotions page visibility", async () => {
      return await this.webActions.isVisible(promocionesSelectors.pageWrapper);
    });
  }

  /**
   * Check if the hero image is visible.
   */
  async isHeroImageVisible(): Promise<boolean> {
    return await allure.step("[WAIT] Check hero image visibility", async () => {
      return await this.webActions.isVisible(promocionesSelectors.heroImage);
    });
  }

  /**
   * Select the "Todas" (All) filter option.
   */
  async selectFilterAll(): Promise<void> {
    await allure.step("[ACT] Select 'Todas' filter", async () => {
      await this.webActions.click(
        promocionesSelectors.filterAllRadio,
        "filterAll",
      );
    });
  }

  /**
   * Select the "Ofertas" (Offers) filter option.
   */
  async selectFilterOffers(): Promise<void> {
    await allure.step("[ACT] Select 'Ofertas' filter", async () => {
      await this.webActions.click(
        promocionesSelectors.filterOffersRadio,
        "filterOffers",
      );
    });
  }

  /**
   * Select the "Sorteos y regalos" (Competitions) filter option.
   */
  async selectFilterCompetitions(): Promise<void> {
    await allure.step("[ACT] Select 'Sorteos y regalos' filter", async () => {
      await this.webActions.click(
        promocionesSelectors.filterCompetitionsRadio,
        "filterCompetitions",
      );
    });
  }

  /**
   * Check if the filters section is visible.
   */
  async isFiltersSectionVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check filters section visibility",
      async () => {
        return await this.webActions.isVisible(
          promocionesSelectors.filtersSection,
        );
      },
    );
  }

  /**
   * Get the total number of offers visible on the page.
   */
  async getOffersCount(): Promise<number> {
    return await allure.step("[DATA] Get total offers count", async () => {
      return await this.webActions.getElementCount(
        promocionesSelectors.offerItemSection,
      );
    });
  }

  /**
   * Get the title of an offer by index (1-based).
   */
  async getOfferTitle(index: number): Promise<string> {
    return await allure.step(
      `[DATA] Get offer title at index ${index}`,
      async () => {
        return await this.webActions.getText(
          `${promocionesSelectors.offerItemSection}:nth-of-type(${index}) ${promocionesSelectors.offerItemTitle}`,
        );
      },
    );
  }

  /**
   * Get the description of an offer by index (1-based).
   */
  async getOfferDescription(index: number): Promise<string> {
    return await allure.step(
      `[DATA] Get offer description at index ${index}`,
      async () => {
        return await this.webActions.getText(
          `${promocionesSelectors.offerItemSection}:nth-of-type(${index}) ${promocionesSelectors.offerItemDescription}`,
        );
      },
    );
  }

  /**
   * Get the expiry date/information of an offer by index (1-based).
   */
  async getOfferExpiryInfo(index: number): Promise<string> {
    return await allure.step(
      `[DATA] Get offer expiry info at index ${index}`,
      async () => {
        return await this.webActions.getText(
          `${promocionesSelectors.offerItemSection}:nth-of-type(${index}) ${promocionesSelectors.offerItemExpiryDate}`,
        );
      },
    );
  }

  /**
   * Click the CTA button of an offer by index (1-based).
   */
  async clickOfferCTA(index: number): Promise<void> {
    await allure.step(
      `[ACT] Click CTA button for offer at index ${index}`,
      async () => {
        await this.webActions.click(
          `${promocionesSelectors.offerItemSection}:nth-of-type(${index}) ${promocionesSelectors.offerItemCTAButton}`,
          `offerCTA_${index}`,
        );
      },
    );
  }

  /**
   * Get the CTA button text of an offer by index (1-based).
   */
  async getOfferCTAText(index: number): Promise<string> {
    return await allure.step(
      `[DATA] Get offer CTA text at index ${index}`,
      async () => {
        return await this.webActions.getText(
          `${promocionesSelectors.offerItemSection}:nth-of-type(${index}) ${promocionesSelectors.offerItemCTAButton}`,
        );
      },
    );
  }



  /**
   * Check if an offer item is visible by index (1-based).
   */
  async isOfferVisible(index: number): Promise<boolean> {
    return await allure.step(
      `[WAIT] Check offer visibility at index ${index}`,
      async () => {
        return await this.webActions.isVisible(
          `${promocionesSelectors.offerItemSection}:nth-of-type(${index})`,
        );
      },
    );
  }

  /**
   * Get all visible offer titles on the current page.
   */
  async getAllOfferTitles(): Promise<string[]> {
    return await allure.step("[DATA] Get all offer titles", async () => {
      const count = await this.getOffersCount();
      const titles: string[] = [];

      for (let i = 1; i <= count; i++) {
        const title = await this.getOfferTitle(i);
        titles.push(title);
      }

      return titles;
    });
  }

  /**
   * Check if the "Todas" (All) filter is selected.
   */
  async isFilterAllSelected(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check if 'Todas' filter is selected",
      async () => {
        return await this.webActions.isVisible(
          `${promocionesSelectors.filterAllRadio}:checked`,
        );
      },
    );
  }

  /**
   * Check if the "Ofertas" (Offers) filter is selected.
   */
  async isFilterOffersSelected(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check if 'Ofertas' filter is selected",
      async () => {
        return await this.webActions.isVisible(
          `${promocionesSelectors.filterOffersRadio}:checked`,
        );
      },
    );
  }

  /**
   * Check if the "Sorteos y regalos" (Competitions) filter is selected.
   */
  async isFilterCompetitionsSelected(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check if 'Sorteos y regalos' filter is selected",
      async () => {
        return await this.webActions.isVisible(
          `${promocionesSelectors.filterCompetitionsRadio}:checked`,
        );
      },
    );
  }
}
