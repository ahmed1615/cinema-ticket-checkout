import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { cinesSelectors } from "./cines.selectors";

export class CinesPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Cines section is visible", async () => {
      await this.webActions.waitForVisible(cinesSelectors.root, 30000, "cinesRoot");
    });
  }
}
