import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { atencionAlClienteSelectors } from "./atencionAlCliente.selectors";

export class AtencionAlClientePage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Atención al cliente page is visible", async () => {
      await this.webActions.waitForVisible(
        atencionAlClienteSelectors.root,
        30000,
        "atencionAlClienteRoot",
      );
      await this.webActions.waitForVisible(
        atencionAlClienteSelectors.searchInput,
        30000,
        "atencionAlClienteSearchInput",
      );
      await this.webActions.waitForVisible(
        atencionAlClienteSelectors.categoryList,
        30000,
        "atencionAlClienteCategoryList",
      );
    });
  }

  async getSearchHeading(): Promise<string> {
    return await allure.step("[DATA] Get search heading", async () => {
      return await this.webActions.getText(atencionAlClienteSelectors.searchHeading);
    });
  }

  async getSearchValue(): Promise<string> {
    return await allure.step("[DATA] Get current search value", async () => {
      return await this.webActions.getInputValue(atencionAlClienteSelectors.searchInput);
    });
  }

  async searchFor(query: string): Promise<void> {
    await allure.step(`[ACT] Search for query: ${query}`, async () => {
      await this.webActions.fill(
        atencionAlClienteSelectors.searchInput,
        query,
        "atencionAlClienteSearchInput",
      );
      await this.webActions.press("Enter");
    });
  }

  async getCategoryCount(): Promise<number> {
    return await allure.step("[DATA] Get category count", async () => {
      await this.webActions.waitForVisible(
        atencionAlClienteSelectors.categoryItem,
        30000,
        "atencionAlClienteCategoryItem",
      );
      return await this.webActions.getElementCount(atencionAlClienteSelectors.categoryItem);
    });
  }

  async getCategoryTitleByIndex(index: number): Promise<string> {
    return await allure.step(`[DATA] Get category title at index ${index}`, async () => {
      const selector = `${atencionAlClienteSelectors.categoryItem}:nth-child(${index + 1}) ${atencionAlClienteSelectors.categoryTitle}`;
      return await this.webActions.getText(selector);
    });
  }

  async getCategoryTitles(): Promise<string[]> {
    return await allure.step("[DATA] Get all category titles", async () => {
      const count = await this.getCategoryCount();
      const titles: string[] = [];

      for (let index = 0; index < count; index++) {
        titles.push(await this.getCategoryTitleByIndex(index));
      }

      return titles;
    });
  }

  async isCategoryVisible(title: string): Promise<boolean> {
    return await allure.step(`[DATA] Check if category is visible: ${title}`, async () => {
      const titles = await this.getCategoryTitles();
      return titles.some((currentTitle) => currentTitle.trim() === title.trim());
    });
  }

  async clickCategoryByIndex(index: number): Promise<void> {
    await allure.step(`[ACT] Click category at index ${index}`, async () => {
      const selector = `${atencionAlClienteSelectors.categoryItem}:nth-child(${index + 1}) ${atencionAlClienteSelectors.categoryLink}`;
      await this.webActions.click(selector, "atencionAlClienteCategoryLink");
    });
  }

  async clickCategoryByTitle(title: string): Promise<void> {
    await allure.step(`[ACT] Click category by title: ${title}`, async () => {
      const titles = await this.getCategoryTitles();
      const matchIndex = titles.findIndex((currentTitle) => currentTitle.trim() === title.trim());

      if (matchIndex === -1) {
        throw new Error(`Category not found: ${title}`);
      }

      await this.clickCategoryByIndex(matchIndex);
    });
  }
}
