import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../../core/webactions/webActions";
import { summarySelectors } from "./summary.selectors";

export class SummaryPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForSummaryPageToLoad(): Promise<void> {
    await allure.step("[WAIT] Wait for summary page to load", async () => {
      await this.webActions.waitForVisible(summarySelectors.pageRoot, 20000, "summaryPageRoot");
      await this.webActions.waitForVisible(summarySelectors.pageTitle, 15000, "summaryPageTitle");
    });
  }

  async getPageTitle(): Promise<string> {
    return await allure.step("[DATA] Get summary page title", async () => {
      return await this.webActions.getText(summarySelectors.pageTitle);
    });
  }

  async getFilmTitle(): Promise<string> {
    return await allure.step("[DATA] Get film title", async () => {
      return await this.webActions.getText(summarySelectors.filmTitle);
    });
  }

  async getCinemaName(): Promise<string> {
    return await allure.step("[DATA] Get cinema name", async () => {
      return await this.webActions.getText(summarySelectors.cinemaName);
    });
  }

  async getScreenName(): Promise<string> {
    return await allure.step("[DATA] Get screen name", async () => {
      return await this.webActions.getText(summarySelectors.screenName);
    });
  }

  async getShowtime(): Promise<string> {
    return await allure.step("[DATA] Get showtime", async () => {
      return await this.webActions.getText(summarySelectors.showtime);
    });
  }

  async getRuntime(): Promise<string> {
    return await allure.step("[DATA] Get runtime", async () => {
      return await this.webActions.getText(summarySelectors.runtime);
    });
  }

  async clickBack(): Promise<void> {
    await allure.step("[ACT] Click back button", async () => {
      await this.webActions.waitForVisible(summarySelectors.backButton, 10000, "backButton");
      await this.webActions.click(summarySelectors.backButton, "backButton");
    });
  }

  async getTicketDescription(): Promise<string> {
    return await allure.step("[DATA] Get ticket description", async () => {
      return await this.webActions.getText(summarySelectors.ticketDescription);
    });
  }

  async getTicketPrice(): Promise<string> {
    return await allure.step("[DATA] Get ticket price", async () => {
      return await this.webActions.getText(summarySelectors.ticketPrice);
    });
  }

  async getFoodItemCount(): Promise<number> {
    return await allure.step("[DATA] Get food item count", async () => {
      return await this.webActions.getElementCount(summarySelectors.foodItem);
    });
  }

  async getTotalCost(): Promise<string> {
    return await allure.step("[DATA] Get total cost", async () => {
      return await this.webActions.getText(summarySelectors.totalCost);
    });
  }

  async getBookingFee(): Promise<string> {
    return await allure.step("[DATA] Get booking fee", async () => {
      return await this.webActions.getText(summarySelectors.bookingFee);
    });
  }

  async getNextButtonText(): Promise<string> {
    return await allure.step("[DATA] Get next button text", async () => {
      return await this.webActions.getText(summarySelectors.nextButton);
    });
  }
}
