import { expect, type Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { summarySelectors } from "../../../../pageObjectsManagers/uk/checkout/summary/summary.selectors";
import type { SummaryData } from "./summary.data";

export class SummaryAssertions {
  constructor(private readonly page: Page) {}

  async expectPageLoaded(): Promise<void> {
    await allure.step("[ASSERT] Summary page is loaded", async () => {
      const root = this.page.locator(summarySelectors.pageRoot);
      await expect(root).toBeVisible();
    });
  }

  async expectPageTitle(data: SummaryData): Promise<void> {
    await allure.step("[ASSERT] Summary page title is visible", async () => {
      const title = this.page.locator(summarySelectors.pageTitle);
      await expect(title).toBeVisible();
      await expect(title).toHaveText(data.pageHeading);
    });
  }

  async expectShowtimeDetailsVisible(): Promise<void> {
    await allure.step("[ASSERT] Showtime details are visible", async () => {
      await expect(this.page.locator(summarySelectors.filmTitle)).toBeVisible();
      await expect(this.page.locator(summarySelectors.cinemaName)).toBeVisible();
      await expect(this.page.locator(summarySelectors.screenName)).toBeVisible();
      await expect(this.page.locator(summarySelectors.showtime)).toBeVisible();
      await expect(this.page.locator(summarySelectors.runtime)).toBeVisible();
    });
  }

  async expectBackButtonVisible(data: SummaryData): Promise<void> {
    await allure.step("[ASSERT] Back button is visible", async () => {
      const backButton = this.page.locator(summarySelectors.backButton);
      await expect(backButton).toBeVisible();
      await expect(backButton).toHaveText(data.backButtonText);
    });
  }

  async expectTicketDetailsVisible(): Promise<void> {
    await allure.step("[ASSERT] Ticket details are visible", async () => {
      await expect(this.page.locator(summarySelectors.ticketDescription)).toBeVisible();
      await expect(this.page.locator(summarySelectors.ticketPrice)).toBeVisible();
    });
  }

  async expectOrderTotalsVisible(): Promise<void> {
    await allure.step("[ASSERT] Order totals are visible", async () => {
      await expect(this.page.locator(summarySelectors.orderTotals)).toBeVisible();
      await expect(this.page.locator(summarySelectors.totalCost)).toBeVisible();
      await expect(this.page.locator(summarySelectors.bookingFee)).toBeVisible();
    });
  }

  async expectNextButtonVisible(data: SummaryData): Promise<void> {
    await allure.step("[ASSERT] Next button is visible", async () => {
      const nextButton = this.page.locator(summarySelectors.nextButton);
      await expect(nextButton).toBeVisible();
      await expect(nextButton).toHaveText(data.nextButtonText);
    });
  }
}
