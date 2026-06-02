import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../../core/webactions/webActions";
import { paymentSelectors } from "./payment.selectors";

export class PaymentPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForPaymentPageToLoad(): Promise<void> {
    await allure.step("[WAIT] Wait for payment page to load", async () => {
      await this.webActions.waitForVisible(paymentSelectors.pageRoot, 20000, "paymentPageRoot");
      await this.webActions.waitForVisible(paymentSelectors.pageTitle, 15000, "paymentPageTitle");
    });
  }

  async getPageTitle(): Promise<string> {
    return await allure.step("[DATA] Get payment page title", async () => {
      return await this.webActions.getText(paymentSelectors.pageTitle);
    });
  }

  async getOrderExpiryText(): Promise<string> {
    return await allure.step("[DATA] Get order expiry countdown text", async () => {
      return await this.webActions.getText(paymentSelectors.orderExpiryCountdown);
    });
  }

  async getFilmTitle(): Promise<string> {
    return await allure.step("[DATA] Get film title", async () => {
      return await this.webActions.getText(paymentSelectors.filmTitle);
    });
  }

  async getPaymentButtonText(): Promise<string> {
    return await allure.step("[DATA] Get payment button text", async () => {
      return await this.webActions.getText(paymentSelectors.payButtonLabel);
    });
  }

  async isPayButtonEnabled(): Promise<boolean> {
    return await allure.step("[CHK] Check if pay button is enabled", async () => {
      return await this.webActions.page.locator(paymentSelectors.payButton).isEnabled();
    });
  }

  async clickBack(): Promise<void> {
    await allure.step("[ACT] Click back button", async () => {
      await this.webActions.waitForVisible(paymentSelectors.backButton, 10000, "backButton");
      await this.webActions.click(paymentSelectors.backButton, "backButton");
    });
  }
}
