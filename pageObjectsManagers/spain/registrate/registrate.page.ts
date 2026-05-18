import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { registrateSelectors } from "./registrate.selectors";

export class RegistratePage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Registrate page is visible", async () => {
      await this.webActions.waitForVisible(
        registrateSelectors.root,
        30000,
        "registrateRoot",
      );
    });
  }
}
