import { expect, type Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { paymentSelectors } from "../../../../pageObjectsManagers/uk/checkout/payment/payment.selectors";
import type { PaymentData } from "./payment.data";

export class PaymentAssertions {
  constructor(private readonly page: Page) {}

  async expectPageLoaded(): Promise<void> {
    await allure.step("[ASSERT] Payment page is loaded", async () => {
      const root = this.page.locator(paymentSelectors.pageRoot);
      await expect(root).toBeVisible();
    });
  }

  async expectPageTitle(data: PaymentData): Promise<void> {
    await allure.step("[ASSERT] Payment page title is visible", async () => {
      const title = this.page.locator(paymentSelectors.pageTitle);
      await expect(title).toBeVisible();
      await expect(title).toHaveText(data.pageHeading);
    });
  }

  async expectOrderExpiryVisible(): Promise<void> {
    await allure.step("[ASSERT] Order expiry countdown is visible", async () => {
      const countdown = this.page.locator(paymentSelectors.orderExpiryCountdown);
      await expect(countdown).toBeVisible();
    });
  }

  async expectBackButtonVisible(data: PaymentData): Promise<void> {
    await allure.step("[ASSERT] Back button is visible", async () => {
      const backButton = this.page.locator(paymentSelectors.backButton);
      await expect(backButton).toBeVisible();
      await expect(backButton).toHaveText(data.backButtonText);
    });
  }

  async expectPaymentFormVisible(): Promise<void> {
    await allure.step("[ASSERT] Payment form is visible", async () => {
      const form = this.page.locator(paymentSelectors.paymentForm);
      await expect(form).toBeVisible();
    });
  }

  async expectPayButtonVisible(data: PaymentData): Promise<void> {
    await allure.step("[ASSERT] Pay button is visible", async () => {
      const button = this.page.locator(paymentSelectors.payButton);
      await expect(button).toBeVisible();
      await expect(button).toHaveText(data.payButtonText);
    });
  }

  async expectPayButtonDisabled(): Promise<void> {
    await allure.step("[ASSERT] Pay button is disabled", async () => {
      const button = this.page.locator(paymentSelectors.payButton);
      await expect(button).toBeDisabled();
    });
  }
}
