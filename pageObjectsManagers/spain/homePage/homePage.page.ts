import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { homePageSelectors } from "./homePage.selectors";

export class HomePagePage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Home page is visible", async () => {
      await this.webActions.waitForVisible(homePageSelectors.root, 30000, "homeRoot");
    });
  }
}
