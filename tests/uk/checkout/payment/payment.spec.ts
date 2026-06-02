import { expect } from "@playwright/test";
import { allure } from "allure-playwright";
import { enrichTestMetadata } from "../../../../core/allure/allureMetadata";
import { test } from "../../../../fixtures/uk/playwright.fixtures";
import { PaymentAssertions } from "./payment.assertions";
import { getPaymentData } from "./payment.data";
import { PaymentPage } from "../../../../pageObjectsManagers/uk/checkout/payment/payment.page";

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:3000";

test.beforeEach(async ({}, testInfo) => {
  await allure.epic("ODEON UK Booking");
  await allure.feature("Payment");
  await enrichTestMetadata(testInfo);
});

test.describe("UK Payment page", () => {
  test("Payment · UK · Page loads with payment form and expiry countdown", async ({ page }) => {
    await allure.story("Payment page loads and displays the payment section");

    const data = getPaymentData();
    const pageObject = new PaymentPage(page);
    const assertions = new PaymentAssertions(page);

    await page.goto(`${BASE_URL}${data.pagePath}`);
    await pageObject.waitForPaymentPageToLoad();
    await assertions.expectPageLoaded();
    await assertions.expectPageTitle(data);
    await assertions.expectOrderExpiryVisible();
    await assertions.expectBackButtonVisible(data);
    await assertions.expectPaymentFormVisible();
    await assertions.expectPayButtonVisible(data);
    await assertions.expectPayButtonDisabled();
  });

  test("Payment · UK · Pay button remains disabled before payment details", async ({ page }) => {
    await allure.story("Payment button is disabled until payment details are entered");

    const data = getPaymentData();
    const pageObject = new PaymentPage(page);
    const assertions = new PaymentAssertions(page);

    await page.goto(`${BASE_URL}${data.pagePath}`);
    await pageObject.waitForPaymentPageToLoad();

    await assertions.expectPayButtonVisible(data);
    await assertions.expectPayButtonDisabled();
  });

  test("Payment · UK · Back button returns to previous checkout step", async ({ page }) => {
    await allure.story("User can navigate backwards from payment page");

    const data = getPaymentData();
    const pageObject = new PaymentPage(page);
    const assertions = new PaymentAssertions(page);

    await page.goto(`${BASE_URL}${data.pagePath}`);
    await pageObject.waitForPaymentPageToLoad();
    await assertions.expectBackButtonVisible(data);

    await pageObject.clickBack();
    await expect(page).toHaveURL(/checkout\//, { timeout: 10000 });
  });
});
