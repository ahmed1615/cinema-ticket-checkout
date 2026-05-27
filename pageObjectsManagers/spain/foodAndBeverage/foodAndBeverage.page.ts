import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { foodAndBeverageSelectors } from "./foodAndBeverage.selectors";
import type { FoodAndBeverageItem, FoodAndBeveragePageContent } from "./foodAndBeverage.types";

export class FoodAndBeveragePage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Food & Beverage page is visible", async () => {
      await this.webActions.waitForVisible(
        foodAndBeverageSelectors.root,
        30000,
        "foodAndBeverageRoot",
      );
      await this.webActions.waitForVisible(
        foodAndBeverageSelectors.itemPickerContainer,
        30000,
        "foodAndBeverageItemPicker",
      );
    });
  }

  async getPageTitle(): Promise<string> {
    return await allure.step("[DATA] Get page title", async () => {
      return await this.webActions.getText(foodAndBeverageSelectors.pageTitle);
    });
  }

  async getDescription(): Promise<string> {
    return await allure.step("[DATA] Get page description", async () => {
      return await this.webActions.getText(foodAndBeverageSelectors.description);
    });
  }

  async getTabCount(): Promise<number> {
    return await allure.step("[DATA] Get number of tabs", async () => {
      return await this.webActions.getElementCount(foodAndBeverageSelectors.tabButton);
    });
  }

  async getTabLabelByIndex(index: number): Promise<string> {
    return await allure.step(`[DATA] Get tab label at index ${index}`, async () => {
      const selector = `${foodAndBeverageSelectors.tabButton}:nth-child(${index + 1}) span`;
      return await this.webActions.getText(selector);
    });
  }

  async getActiveTabLabel(): Promise<string> {
    return await allure.step("[DATA] Get active tab label", async () => {
      const selector = `${foodAndBeverageSelectors.tabButton}[aria-selected='true'] span`;
      return await this.webActions.getText(selector);
    });
  }

  async clickTabByIndex(index: number): Promise<void> {
    await allure.step(`[ACT] Click tab at index ${index}`, async () => {
      const selector = `${foodAndBeverageSelectors.tabButton}:nth-child(${index + 1})`;
      await this.webActions.click(selector);
      await this.webActions.waitForLoad();
    });
  }

  async getProductCount(): Promise<number> {
    return await allure.step("[DATA] Get product count", async () => {
      return await this.webActions.getElementCount(foodAndBeverageSelectors.productCard);
    });
  }

  async getProductNameByIndex(index: number): Promise<string> {
    return await allure.step(`[DATA] Get product name at index ${index}`, async () => {
      const selector = `${foodAndBeverageSelectors.productCard}:nth-child(${index + 1}) ${foodAndBeverageSelectors.productName}`;
      return await this.webActions.getText(selector);
    });
  }

  async getProductPriceByIndex(index: number): Promise<string> {
    return await allure.step(`[DATA] Get product price at index ${index}`, async () => {
      const selector = `${foodAndBeverageSelectors.productCard}:nth-child(${index + 1}) ${foodAndBeverageSelectors.productPrice}`;
      return await this.webActions.getText(selector);
    });
  }

  async clickAddProductByIndex(index: number): Promise<void> {
    await allure.step(`[ACT] Add product at index ${index}`, async () => {
      const selector = `${foodAndBeverageSelectors.productCard}:nth-child(${index + 1}) ${foodAndBeverageSelectors.productButton}`;
      await this.webActions.click(selector);
      await this.webActions.waitForLoad();
    });
  }

  async openAllergensInformation(): Promise<void> {
    await allure.step("[ACT] Open allergens information", async () => {
      await this.webActions.click(foodAndBeverageSelectors.allergensLink);
      await this.webActions.waitForVisible(
        foodAndBeverageSelectors.allergensContent,
        10000,
        "allergensContent",
      );
    });
  }

  async getSubtotalAmount(): Promise<string> {
    return await allure.step("[DATA] Get subtotal amount", async () => {
      return await this.webActions.getText(foodAndBeverageSelectors.subtotalAmount);
    });
  }

  async getTotalAmount(): Promise<string> {
    return await allure.step("[DATA] Get total amount", async () => {
      const amounts = await this.webActions.getElements(foodAndBeverageSelectors.totalAmount);
      if (amounts.length === 0) {
        return "";
      }
      return await this.webActions.getText(amounts[amounts.length - 1]);
    });
  }

  async getPageContent(): Promise<FoodAndBeveragePageContent> {
    return await allure.step("[DATA] Get full page content", async () => {
      const tabCount = await this.getTabCount();
      const tabs: string[] = [];
      for (let i = 0; i < tabCount; i++) {
        tabs.push(await this.getTabLabelByIndex(i));
      }

      const productCount = await this.getProductCount();
      const items: FoodAndBeverageItem[] = [];
      for (let i = 0; i < productCount; i++) {
        items.push({
          name: await this.getProductNameByIndex(i),
          price: await this.getProductPriceByIndex(i),
        });
      }

      return {
        pageTitle: await this.getPageTitle(),
        description: await this.getDescription(),
        activeTab: await this.getActiveTabLabel(),
        tabs,
        items,
      };
    });
  }
}
