import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { iniciaSesionSelectors } from "./iniciaSesion.selectors";

export class IniciaSesionPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Inicia sesion page is visible", async () => {
      await this.webActions.waitForVisible(
        iniciaSesionSelectors.root,
        30000,
        "iniciaSesionRoot",
      );
    });
  }
}
