import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { cinemasSelectors } from "./cinemas.selectors";

export class CinemasPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Cinemas page is loaded", async () => {
      await this.webActions.waitForVisible(
        cinemasSelectors.pageRoot,
        30000,
        "pageRoot",
      );
    });
  }

  async isHeadingVisible(): Promise<boolean> {
    return await allure.step("[WAIT] Cinemas heading is visible", async () => {
      return await this.webActions.isVisible(cinemasSelectors.pageHeading);
    });
  }

  async searchCinemaByName(cinemaName: string): Promise<void> {
    await allure.step(`[ACT] Search cinema by name: ${cinemaName}`, async () => {
      await this.webActions.waitForVisible(
        cinemasSelectors.searchWrapper,
        30000,
        "searchWrapper",
      );
      await this.webActions.click(cinemasSelectors.searchWrapper, "searchWrapper");
      await this.webActions.fill(
        cinemasSelectors.searchInput,
        cinemaName,
        "searchInput",
      );
    });
  }

  async clickFirstCinemaInList(): Promise<void> {
    await allure.step("[ACT] Click first cinema list element", async () => {
      const firstCinema = this.webActions
        .locator(cinemasSelectors.cinemaListElement)
        .first();
      await firstCinema.waitFor({ state: "visible", timeout: 30000 });
      await firstCinema.scrollIntoViewIfNeeded();
      await firstCinema.click();
    });
  }

  async clickFirstShowtimeDetailWrapper(): Promise<void> {
    await allure.step("[ACT] Click first available showtime detail", async () => {
      const firstShowtime = this.webActions
        .locator(cinemasSelectors.showtimeDetailWrapper)
        .first();
      await firstShowtime.waitFor({ state: "visible", timeout: 30000 });
      await firstShowtime.scrollIntoViewIfNeeded();
      await firstShowtime.click();
    });
  }
}
