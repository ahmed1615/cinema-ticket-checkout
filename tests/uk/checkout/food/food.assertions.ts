import { expect, type Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { foodSelectors } from "../../../../pageObjectsManagers/uk/checkout/food/food.selectors";

export class FoodAssertions {
  constructor(private readonly page: Page) {}

  async expectPageLoaded(): Promise<void> {
    await allure.step("[ASSERT] Food page is loaded", async () => {
      const root = this.page.locator(foodSelectors.pageRoot);
      await expect(root).toBeVisible();
    });
  }

  async expectItemPickerVisible(): Promise<void> {
    await allure.step("[ASSERT] Food item picker is visible", async () => {
      const picker = this.page.locator(foodSelectors.itemPickerContainer);
      await expect(picker).toBeVisible();
    });
  }

  async expectAtLeastOneTab(): Promise<void> {
    await allure.step("[ASSERT] At least one food tab is visible", async () => {
      const tabs = this.page.locator(foodSelectors.tabButton);
      const tabCount = await tabs.count();
      await expect(tabCount).toBeGreaterThan(0);
    });
  }

  async expectProductCountGreaterThan(minimum: number): Promise<void> {
    await allure.step("[ASSERT] Food product count is greater than minimum", async () => {
      const products = this.page.locator(foodSelectors.productCard);
      const productCount = await products.count();
      await expect(productCount).toBeGreaterThan(minimum);
    });
  }

  async expectOrderSummaryVisible(): Promise<void> {
    await allure.step("[ASSERT] Order summary is visible", async () => {
      const summary = this.page.locator(foodSelectors.orderSummary);
      await expect(summary).toBeVisible();
    });
  }

  async expectAllergensInformationVisible(): Promise<void> {
    await allure.step("[ASSERT] Allergens information is visible", async () => {
      const allergens = this.page.locator(foodSelectors.allergensContent);
      await expect(allergens).toBeVisible();
    });
  }
}
