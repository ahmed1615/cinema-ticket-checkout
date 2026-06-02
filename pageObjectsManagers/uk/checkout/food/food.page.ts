import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../../core/webactions/webActions";
import { foodSelectors } from "./food.selectors";

export class FoodPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForFoodPageToLoad(): Promise<void> {
    await allure.step("[WAIT] Wait for food page to load", async () => {
      await this.webActions.waitForVisible(foodSelectors.pageRoot, 20000, "foodPageRoot");
      await this.webActions.waitForVisible(foodSelectors.itemPickerContainer, 20000, "itemPickerContainer");
    });
  }

  async getPageTitle(): Promise<string> {
    return await allure.step("[DATA] Get food page title", async () => {
      return await this.webActions.getText(foodSelectors.pageTitle);
    });
  }

  async getPageDescription(): Promise<string> {
    return await allure.step("[DATA] Get food page description", async () => {
      return await this.webActions.getText(foodSelectors.pageDescription);
    });
  }

  async getTabCount(): Promise<number> {
    return await allure.step("[DATA] Get food tab count", async () => {
      return await this.webActions.getElementCount(foodSelectors.tabButton);
    });
  }

  async getActiveTabLabel(): Promise<string> {
    return await allure.step("[DATA] Get active food tab label", async () => {
      const selector = `${foodSelectors.tabButton}[aria-selected='true'] span`;
      return await this.webActions.getText(selector);
    });
  }

  async getProductCount(): Promise<number> {
    return await allure.step("[DATA] Get food product count", async () => {
      return await this.webActions.getElementCount(foodSelectors.productCard);
    });
  }

  async getProductNameByIndex(index: number): Promise<string> {
    return await allure.step(`[DATA] Get food product name at index ${index}`, async () => {
      const selector = `${foodSelectors.productCard}:nth-child(${index + 1}) ${foodSelectors.productName}`;
      return await this.webActions.getText(selector);
    });
  }

  async getProductPriceByIndex(index: number): Promise<string> {
    return await allure.step(`[DATA] Get food product price at index ${index}`, async () => {
      const selector = `${foodSelectors.productCard}:nth-child(${index + 1}) ${foodSelectors.productPrice}`;
      return await this.webActions.getText(selector);
    });
  }

  async clickAddProductByIndex(index: number): Promise<void> {
    await allure.step(`[ACT] Add food product at index ${index}`, async () => {
      const selector = `${foodSelectors.productCard}:nth-child(${index + 1}) ${foodSelectors.productButton}`;
      await this.webActions.click(selector, `addFoodProduct${index}`);
      await this.webActions.waitForLoad();
    });
  }

  async openAllergensInformation(): Promise<void> {
    await allure.step("[ACT] Open food allergens information", async () => {
      await this.webActions.waitForVisible(foodSelectors.allergensLink, 10000, "allergensLink");
      await this.webActions.click(foodSelectors.allergensLink, "allergensLink");
      await this.webActions.waitForVisible(foodSelectors.allergensContent, 10000, "allergensContent");
    });
  }

  async getSubtotalAmount(): Promise<string> {
    return await allure.step("[DATA] Get food subtotal amount", async () => {
      return await this.webActions.getText(foodSelectors.subtotalAmount);
    });
  }

  async getTotalAmount(): Promise<string> {
    return await allure.step("[DATA] Get food total amount", async () => {
      const amounts = await this.webActions.getElements(foodSelectors.totalAmount);
      if (amounts.length === 0) {
        return "";
      }
      return await this.webActions.getText(amounts[amounts.length - 1]);
    });
  }
}
