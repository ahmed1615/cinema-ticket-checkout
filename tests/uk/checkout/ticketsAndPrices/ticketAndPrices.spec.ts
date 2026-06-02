import { expect } from "@playwright/test";
import { allure } from "allure-playwright";
import { enrichTestMetadata } from "../../../../core/allure/allureMetadata";
import { test } from "../../../../fixtures/uk/playwright.fixtures";
import { TicketsAndPricesAssertions } from "./ticketsAndPrices.assertions";
import { getTicketsAndPricesData } from "./ticketsAndPrices.data";
import { TicketsAndPricesPage } from "../../../../pageObjectsManagers/uk/checkout/ticketsAndPrices/ticketsAndPrices.page";

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:3000";
const TICKETS_AND_PRICES_PATH = "/checkout/tickets-and-prices/";

test.beforeEach(async ({}, testInfo) => {
  await allure.epic("ODEON UK Booking");
  await allure.feature("Tickets and Prices");
  await enrichTestMetadata(testInfo);
});

test.describe("UK Tickets and Prices", () => {
  test("Tickets & Prices · UK · Page loads with key ticket controls", async ({ page }) => {
    await allure.story("Tickets and prices page displays ticket picker, special codes and sign up links");

    const data = getTicketsAndPricesData();
    const pageObject = new TicketsAndPricesPage(page);
    const assertions = new TicketsAndPricesAssertions(page);

    await page.goto(`${BASE_URL}${TICKETS_AND_PRICES_PATH}`);
    await pageObject.waitForTicketsAndPricesPageToLoad();
    await assertions.expectPageLoaded();
    await assertions.expectPageTitleVisible(data);
    await assertions.expectSpecialCodeSectionVisible();
    await assertions.expectTicketRowVisible(data.defaultTicketName);
    await assertions.expectTicketPrice(data.defaultTicketName, data.defaultTicketPrice);
    await assertions.expectSignUpForFreeVisible();
    await assertions.expectOrderButtonText(data.orderButtonInitialText);
    await assertions.expectOrderButtonDisabled();
    await assertions.expectMyLimitlessLinkVisible(data);
  });

  test("Tickets & Prices · UK · Quantity increment updates ticket count", async ({ page }) => {
    await allure.story("User increments ticket quantity and sees the updated selection count");

    const data = getTicketsAndPricesData();
    const pageObject = new TicketsAndPricesPage(page);
    const assertions = new TicketsAndPricesAssertions(page);

    await page.goto(`${BASE_URL}${TICKETS_AND_PRICES_PATH}`);
    await pageObject.waitForTicketsAndPricesPageToLoad();
    await assertions.expectTicketRowVisible(data.defaultTicketName);

    const initialQuantity = await pageObject.getTicketQuantity(data.defaultTicketName);
    await pageObject.clickTicketQuantityPlus(data.defaultTicketName);

    const updatedQuantity = await pageObject.getTicketQuantity(data.defaultTicketName);
    await expect(updatedQuantity).toBeGreaterThan(initialQuantity);

    const selectedCount = await pageObject.getSelectedTicketsCount();
    await expect(selectedCount).toMatch(/\d+\/1/);
  });

  test("Tickets & Prices · UK · Special code input and add button are visible", async ({ page }) => {
    await allure.story("Special code input is visible and the add button is available");

    const pageObject = new TicketsAndPricesPage(page);
    const assertions = new TicketsAndPricesAssertions(page);

    await page.goto(`${BASE_URL}${TICKETS_AND_PRICES_PATH}`);
    await pageObject.waitForTicketsAndPricesPageToLoad();
    await assertions.expectSpecialCodeSectionVisible();

    await pageObject.fillSpecialCode("PROMO123");
    await pageObject.clickAddSpecialCode();
    await assertions.expectSpecialCodeSectionVisible();
  });
});
