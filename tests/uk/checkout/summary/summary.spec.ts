import { expect } from "@playwright/test";
import { allure } from "allure-playwright";
import { enrichTestMetadata } from "../../../../core/allure/allureMetadata";
import { test } from "../../../../fixtures/uk/playwright.fixtures";
import { SummaryAssertions } from "./summary.assertions";
import { getSummaryData } from "./summary.data";
import { SummaryPage } from "../../../../pageObjectsManagers/uk/checkout/summary/summary.page";

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:3000";

test.beforeEach(async ({}, testInfo) => {
  await allure.epic("ODEON UK Booking");
  await allure.feature("Summary");
  await enrichTestMetadata(testInfo);
});

test.describe("UK Summary page", () => {
  test("Summary · UK · Page loads with showtime and order total details", async ({ page }) => {
    await allure.story("Summary page displays the final order summary details");

    const data = getSummaryData();
    const pageObject = new SummaryPage(page);
    const assertions = new SummaryAssertions(page);

    await page.goto(`${BASE_URL}${data.pagePath}`);
    await pageObject.waitForSummaryPageToLoad();
    await assertions.expectPageLoaded();
    await assertions.expectPageTitle(data);
    await assertions.expectShowtimeDetailsVisible();
    await assertions.expectBackButtonVisible(data);
    await assertions.expectTicketDetailsVisible();
    await assertions.expectOrderTotalsVisible();
    await assertions.expectNextButtonVisible(data);
  });

  test("Summary · UK · Total cost and booking fee are displayed", async ({ page }) => {
    await allure.story("Summary page shows the order total and booking fee");

    const data = getSummaryData();
    const pageObject = new SummaryPage(page);
    const assertions = new SummaryAssertions(page);

    await page.goto(`${BASE_URL}${data.pagePath}`);
    await pageObject.waitForSummaryPageToLoad();

    const totalCost = await pageObject.getTotalCost();
    const bookingFee = await pageObject.getBookingFee();

    await expect(totalCost).toMatch(/£\d+/);
    await expect(bookingFee).toMatch(/£\d+/);
    await assertions.expectOrderTotalsVisible();
  });

  test("Summary · UK · Back button returns to previous checkout step", async ({ page }) => {
    await allure.story("User can navigate backwards from summary page");

    const data = getSummaryData();
    const pageObject = new SummaryPage(page);
    const assertions = new SummaryAssertions(page);

    await page.goto(`${BASE_URL}${data.pagePath}`);
    await pageObject.waitForSummaryPageToLoad();
    await assertions.expectBackButtonVisible(data);

    await pageObject.clickBack();
    await expect(page).toHaveURL(/checkout\//, { timeout: 10000 });
  });
});
