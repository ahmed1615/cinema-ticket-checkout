import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { bonosSelectors } from "./bonos.selectors";

export class BonosPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Bonos section is visible", async () => {
      await this.webActions.waitForVisible(bonosSelectors.root, 30000, "bonosRoot");
    });
  }
}
