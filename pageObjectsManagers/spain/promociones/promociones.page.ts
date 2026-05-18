import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { promocionesSelectors } from "./promociones.selectors";

export class PromocionesPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Promociones section is visible", async () => {
      await this.webActions.waitForVisible(
        promocionesSelectors.root,
        30000,
        "promocionesRoot",
      );
    });
  }
}
