import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../../core/webactions/webActions";
import { ticketAndPricesSelectors } from "./ticketAndPrices.selectors";

export class TicketsAndPricesPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForTicketsAndPricesPageToLoad(): Promise<void> {
    await allure.step("[WAIT] Wait for tickets and prices page to load", async () => {
      await this.webActions.waitForVisible(
        ticketAndPricesSelectors.pageRoot,
        20000,
        "ticketsAndPricesPageRoot"
      );
      await this.webActions.waitForVisible(
        ticketAndPricesSelectors.pageTitle,
        15000,
        "ticketsAndPricesTitle"
      );
    });
  }

  async fillSpecialCode(code: string): Promise<void> {
    await allure.step("[ACT] Fill special code", async () => {
      await this.webActions.waitForVisible(
        ticketAndPricesSelectors.specialCodeInput,
        10000,
        "specialCodeInput"
      );
      await this.webActions.fill(
        ticketAndPricesSelectors.specialCodeInput,
        code,
        "specialCodeInput"
      );
    });
  }

  async clickAddSpecialCode(): Promise<void> {
    await allure.step("[ACT] Click add special code button", async () => {
      await this.webActions.waitForVisible(
        ticketAndPricesSelectors.specialCodeAddButton,
        10000,
        "specialCodeAddButton"
      );
      await this.webActions.click(
        ticketAndPricesSelectors.specialCodeAddButton,
        "specialCodeAddButton"
      );
    });
  }

  async clickSignUpForFree(): Promise<void> {
    await allure.step("[ACT] Click sign up for free link", async () => {
      await this.webActions.waitForVisible(
        ticketAndPricesSelectors.loyaltySignUpLink,
        10000,
        "loyaltySignUpLink"
      );
      await this.webActions.click(
        ticketAndPricesSelectors.loyaltySignUpLink,
        "loyaltySignUpLink"
      );
    });
  }

  async clickTicketQuantityPlus(ticketName: string): Promise<void> {
    await allure.step(
      `[ACT] Click quantity plus for ticket ${ticketName}`,
      async () => {
        const button = this.getTicketRow(ticketName).locator(
          ticketAndPricesSelectors.quantityPlusButton
        );
        await button.waitFor({ state: "visible", timeout: 10000 });
        await button.click();
      }
    );
  }

  async getTicketQuantity(ticketName: string): Promise<number> {
    return await allure.step(
      `[GET] Get ticket quantity for ${ticketName}`,
      async () => {
        const input = this.getTicketRow(ticketName).locator(
          ticketAndPricesSelectors.quantityInput
        );
        const value = await input.inputValue();
        return Number(value || 0);
      }
    );
  }

  async getSelectedTicketsCount(): Promise<string> {
    return await allure.step("[GET] Get selected tickets count", async () => {
      const countLabel = this.webActions.page.locator(
        ticketAndPricesSelectors.ticketsSelectedCounter
      );
      return (await countLabel.textContent())?.trim() || "";
    });
  }

  async getTicketPrice(ticketName: string): Promise<string> {
    return await allure.step("[GET] Get ticket price", async () => {
      const price = this.getTicketRow(ticketName).locator(
        ticketAndPricesSelectors.ticketPrice
      );
      return (await price.textContent())?.trim() || "";
    });
  }

  async getOrderButtonText(): Promise<string> {
    return await allure.step("[GET] Get order button text", async () => {
      const button = this.webActions.page.locator(
        ticketAndPricesSelectors.orderTotalsButton
      );
      return (await button.textContent())?.trim() || "";
    });
  }

  async isOrderButtonEnabled(): Promise<boolean> {
    return await allure.step("[CHK] Check if order button is enabled", async () => {
      return await this.webActions.page
        .locator(ticketAndPricesSelectors.orderTotalsButton)
        .isEnabled();
    });
  }

  private getTicketRow(ticketName: string) {
    return this.webActions.page.locator(
      `${ticketAndPricesSelectors.ticketRow}:has-text("${ticketName}")`
    );
  }
}
