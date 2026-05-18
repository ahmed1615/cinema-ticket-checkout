import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { peliculasSelectors } from "./peliculas.selectors";

export class PeliculasPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Peliculas section is visible", async () => {
      await this.webActions.waitForVisible(
        peliculasSelectors.root,
        30000,
        "peliculasRoot",
      );
    });
  }
}
