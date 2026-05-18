import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { programasSelectors } from "./programas.selectors";

export class ProgramasPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Programas section is visible", async () => {
      await this.webActions.waitForVisible(
        programasSelectors.root,
        30000,
        "programasRoot",
      );
    });
  }
}
