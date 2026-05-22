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

  async getHeroSectionTitle(): Promise<string> {
    return await this.webActions.getText(programasSelectors.heroSectionTitle);
  }

  async getProgramsSectionTitle(): Promise<string> {
    return await this.webActions.getText(programasSelectors.programsSectionTitle);
  }

  async clickMyCinesaProgram(): Promise<void> {
    await allure.step("[ACT] Click myCINESA program button", async () => {
      await this.webActions.click(
        programasSelectors.myCinesaProgramButton,
        "myCinesaProgramButton",
      );
    });
  }

  async clickUnlimitedProgram(): Promise<void> {
    await allure.step("[ACT] Click unlimited program button", async () => {
      await this.webActions.click(
        programasSelectors.unlimitedProgramButton,
        "unlimitedProgramButton",
      );
    });
  }

  async isProgramasNavigationActive(): Promise<boolean> {
    return await this.webActions.isVisible(programasSelectors.activeHeaderLink);
  }
}
