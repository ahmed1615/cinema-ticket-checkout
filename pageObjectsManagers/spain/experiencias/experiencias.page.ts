import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { experienciasSelectors } from "./experiencias.selectors";

export class ExperienciasPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async navigateToExperiencias(): Promise<void> {
    await allure.step("[NAV] Navigate to Experiencias page", async () => {
      await this.webActions.navigateTo("/experiencias/");
    });
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Experiencias section is visible", async () => {
      await this.webActions.waitForVisible(
        experienciasSelectors.root,
        30000,
        "experienciasRoot",
      );
    });
  }
}
