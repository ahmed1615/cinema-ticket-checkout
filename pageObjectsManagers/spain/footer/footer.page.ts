import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { footerSelectors } from "./footer.selectors";

export class FooterPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForVisible(): Promise<void> {
    await allure.step("[WAIT] Footer is visible", async () => {
      await this.webActions.waitForVisible(
        footerSelectors.root,
        30000,
        "footerRoot",
      );
    });
  }
}
