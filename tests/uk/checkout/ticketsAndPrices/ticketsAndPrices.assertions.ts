import { expect, type Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { ticketAndPricesSelectors } from "../../../../pageObjectsManagers/uk/checkout/ticketsAndPrices/ticketAndPrices.selectors";
import type { TicketsAndPricesData } from "./ticketsAndPrices.data";

export class TicketsAndPricesAssertions {
  constructor(private readonly page: Page) {}

  async expectPageLoaded(): Promise<void> {
    await allure.step("[ASSERT] Tickets and prices page is loaded", async () => {
      const root = this.page.locator(ticketAndPricesSelectors.pageRoot);
      await expect(root).toBeVisible();
    });
  }

  async expectPageTitleVisible(data: TicketsAndPricesData): Promise<void> {
    await allure.step("[ASSERT] Tickets page title is visible", async () => {
      const title = this.page.locator(ticketAndPricesSelectors.pageTitle);
      await expect(title).toBeVisible();
      await expect(title).toHaveText(data.pageHeading);
    });
  }

  async expectSpecialCodeSectionVisible(): Promise<void> {
    await allure.step("[ASSERT] Special code section is visible", async () => {
      const section = this.page.locator(ticketAndPricesSelectors.specialCodeSection);
      await expect(section).toBeVisible();
    });
  }

  async expectTicketsSelectedCounter(text: string): Promise<void> {
    await allure.step("[ASSERT] Tickets selected counter shows correct value", async () => {
      const counter = this.page.locator(ticketAndPricesSelectors.ticketsSelectedCounter);
      await expect(counter).toHaveText(text);
    });
  }

  async expectTicketRowVisible(ticketName: string): Promise<void> {
    await allure.step("[ASSERT] Ticket row is visible", async () => {
      const row = this.page.locator(ticketAndPricesSelectors.ticketRow, {
        hasText: ticketName,
      });
      await expect(row).toBeVisible();
    });
  }

  async expectTicketPrice(ticketName: string, expectedPrice: string): Promise<void> {
    await allure.step("[ASSERT] Ticket price is correct", async () => {
      const price = this.page.locator(
        `${ticketAndPricesSelectors.ticketRow}:has-text("${ticketName}") ${ticketAndPricesSelectors.ticketPrice}`
      );
      await expect(price).toHaveText(expectedPrice);
    });
  }

  async expectSignUpForFreeVisible(): Promise<void> {
    await allure.step("[ASSERT] Sign up for free link is visible", async () => {
      const link = this.page.locator(ticketAndPricesSelectors.loyaltySignUpLink);
      await expect(link).toBeVisible();
      await expect(link).toHaveText(/Sign up for free/i);
    });
  }

  async expectOrderButtonText(expectedText: string): Promise<void> {
    await allure.step("[ASSERT] Order button text is correct", async () => {
      const button = this.page.locator(ticketAndPricesSelectors.orderTotalsButton);
      await expect(button).toHaveText(expectedText);
    });
  }

  async expectOrderButtonDisabled(): Promise<void> {
    await allure.step("[ASSERT] Order button is disabled", async () => {
      const button = this.page.locator(ticketAndPricesSelectors.orderTotalsButton);
      await expect(button).toBeDisabled();
    });
  }

  async expectOrderButtonEnabled(): Promise<void> {
    await allure.step("[ASSERT] Order button is enabled", async () => {
      const button = this.page.locator(ticketAndPricesSelectors.orderTotalsButton);
      await expect(button).toBeEnabled();
    });
  }

  async expectMyLimitlessLinkVisible(data: TicketsAndPricesData): Promise<void> {
    await allure.step("[ASSERT] myLIMITLESS sign up link is visible", async () => {
      const link = this.page.locator(ticketAndPricesSelectors.myLimitlessLink);
      await expect(link).toBeVisible();
      await expect(link).toHaveText(data.myLimitlessLinkText);
    });
  }
}
