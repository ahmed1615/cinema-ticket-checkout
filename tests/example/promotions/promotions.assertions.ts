/**
 * Promotions Page Assertions
 *
 * All assertions for promotions page test validations.
 */

import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { allure } from "allure-playwright";

import { promocionesSelectors } from "../../../pageObjectsManagers/spain/promociones/promociones.selectors";

export class PromotionsPageAssertions {
  constructor(private readonly page: Page) {}

  /**
   * Assert promotions page is visible.
   */
  async expectPromotionsPageVisible(): Promise<void> {
    await allure.step("[ASSERT] Promotions page is visible", async () => {
      await expect(
        this.page.locator(promocionesSelectors.pageWrapper),
      ).toBeVisible();
    });
  }

  /**
   * Assert hero image is visible.
   */
  async expectHeroImageVisible(): Promise<void> {
    await allure.step("[ASSERT] Hero image is visible", async () => {
      await expect(
        this.page.locator(promocionesSelectors.heroImage),
      ).toBeVisible();
    });
  }

  /**
   * Assert filters section is visible.
   */
  async expectFiltersSectionVisible(): Promise<void> {
    await allure.step("[ASSERT] Filters section is visible", async () => {
      await expect(
        this.page.locator(promocionesSelectors.filtersSection),
      ).toBeVisible();
    });
  }

  /**
   * Assert "Todas" filter is visible.
   */
  async expectFilterAllVisible(): Promise<void> {
    await allure.step("[ASSERT] 'Todas' filter is visible", async () => {
      await expect(
        this.page.locator(promocionesSelectors.filterAllRadio),
      ).toBeVisible();
    });
  }

  /**
   * Assert "Ofertas" filter is visible.
   */
  async expectFilterOffersVisible(): Promise<void> {
    await allure.step("[ASSERT] 'Ofertas' filter is visible", async () => {
      await expect(
        this.page.locator(promocionesSelectors.filterOffersRadio),
      ).toBeVisible();
    });
  }

  /**
   * Assert "Sorteos y regalos" filter is visible.
   */
  async expectFilterCompetitionsVisible(): Promise<void> {
    await allure.step("[ASSERT] 'Sorteos y regalos' filter is visible", async () => {
      await expect(
        this.page.locator(promocionesSelectors.filterCompetitionsRadio),
      ).toBeVisible();
    });
  }

  /**
   * Assert at least one offer is displayed.
   */
  async expectOffersExist(): Promise<void> {
    await allure.step("[ASSERT] At least one offer exists", async () => {
      await expect(
        this.page.locator(promocionesSelectors.offerItemSection).first(),
      ).toBeVisible();
    });
  }

  /**
   * Assert specific number of offers are displayed.
   */
  async expectOffersCount(expectedCount: number): Promise<void> {
    await allure.step(
      `[ASSERT] Expected ${expectedCount} offers are displayed`,
      async () => {
        const offers = this.page.locator(promocionesSelectors.offerItemSection);
        await expect(offers).toHaveCount(expectedCount);
      },
    );
  }

  /**
   * Assert offer title contains expected text.
   */
  async expectOfferTitleContains(
    offerIndex: number,
    expectedText: string,
  ): Promise<void> {
    await allure.step(
      `[ASSERT] Offer #${offerIndex} title contains '${expectedText}'`,
      async () => {
        await expect(
          this.page
            .locator(promocionesSelectors.offerItemSection)
            .nth(offerIndex - 1)
            .locator(promocionesSelectors.offerItemTitle),
        ).toContainText(expectedText);
      },
    );
  }

  /**
   * Assert offer description is visible.
   */
  async expectOfferDescriptionVisible(offerIndex: number): Promise<void> {
    await allure.step(
      `[ASSERT] Offer #${offerIndex} description is visible`,
      async () => {
        await expect(
          this.page
            .locator(promocionesSelectors.offerItemSection)
            .nth(offerIndex - 1)
            .locator(promocionesSelectors.offerItemDescription),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert offer expiry date is visible.
   */
  async expectOfferExpiryDateVisible(offerIndex: number): Promise<void> {
    await allure.step(
      `[ASSERT] Offer #${offerIndex} expiry date is visible`,
      async () => {
        await expect(
          this.page
            .locator(promocionesSelectors.offerItemSection)
            .nth(offerIndex - 1)
            .locator(promocionesSelectors.offerItemExpiryDate),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert offer CTA button is visible.
   */
  async expectOfferCTAButtonVisible(offerIndex: number): Promise<void> {
    await allure.step(
      `[ASSERT] Offer #${offerIndex} CTA button is visible`,
      async () => {
        await expect(
          this.page
            .locator(promocionesSelectors.offerItemSection)
            .nth(offerIndex - 1)
            .locator(promocionesSelectors.offerItemCTAButton),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert offer CTA button contains expected text.
   */
  async expectOfferCTAButtonContains(
    offerIndex: number,
    expectedText: string,
  ): Promise<void> {
    await allure.step(
      `[ASSERT] Offer #${offerIndex} CTA button contains '${expectedText}'`,
      async () => {
        await expect(
          this.page
            .locator(promocionesSelectors.offerItemSection)
            .nth(offerIndex - 1)
            .locator(promocionesSelectors.offerItemCTAButton),
        ).toContainText(expectedText);
      },
    );
  }

  /**
   * Assert "Todas" filter is selected.
   */
  async expectFilterAllSelected(): Promise<void> {
    await allure.step("[ASSERT] 'Todas' filter is selected", async () => {
      await expect(
        this.page.locator(promocionesSelectors.filterAllRadio),
      ).toBeChecked();
    });
  }

  /**
   * Assert "Ofertas" filter is selected.
   */
  async expectFilterOffersSelected(): Promise<void> {
    await allure.step("[ASSERT] 'Ofertas' filter is selected", async () => {
      await expect(
        this.page.locator(promocionesSelectors.filterOffersRadio),
      ).toBeChecked();
    });
  }

  /**
   * Assert "Sorteos y regalos" filter is selected.
   */
  async expectFilterCompetitionsSelected(): Promise<void> {
    await allure.step(
      "[ASSERT] 'Sorteos y regalos' filter is selected",
      async () => {
        await expect(
          this.page.locator(promocionesSelectors.filterCompetitionsRadio),
        ).toBeChecked();
      },
    );
  }

  /**
   * Assert offer image is visible.
   */
  async expectOfferImageVisible(offerIndex: number): Promise<void> {
    await allure.step(
      `[ASSERT] Offer #${offerIndex} image is visible`,
      async () => {
        await expect(
          this.page
            .locator(promocionesSelectors.offerItemSection)
            .nth(offerIndex - 1)
            .locator(promocionesSelectors.offerItemImage),
        ).toBeVisible();
      },
    );
  }
}
