import { expect } from "@playwright/test";
import { allure } from "allure-playwright";
import { enrichTestMetadata } from "../../../../core/allure/allureMetadata";
import { test } from "../../../../fixtures/uk/playwright.fixtures";
import { FoodAssertions } from "./food.assertions";
import { getFoodData } from "./food.data";
import { FoodPage } from "../../../../pageObjectsManagers/uk/checkout/food/food.page";

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:3000";

test.beforeEach(async ({}, testInfo) => {
  await allure.epic("ODEON UK Booking");
  await allure.feature("Food selection");
  await enrichTestMetadata(testInfo);
});

test.describe("UK Food selection", () => {
  test("Food · UK · Page loads with food picker and order summary", async ({ page }) => {
    await allure.story("Food page loads and displays food selection UI");

    const data = getFoodData();
    const pageObject = new FoodPage(page);
    const assertions = new FoodAssertions(page);

    await page.goto(`${BASE_URL}${data.pagePath}`);
    await pageObject.waitForFoodPageToLoad();
    await assertions.expectPageLoaded();
    await assertions.expectItemPickerVisible();
    await assertions.expectAtLeastOneTab();
    await assertions.expectProductCountGreaterThan(0);
    await assertions.expectOrderSummaryVisible();
  });

  test("Food · UK · Adding a product updates the subtotal", async ({ page }) => {
    await allure.story("Adding a product updates the order summary subtotal");

    const data = getFoodData();
    const pageObject = new FoodPage(page);
    const assertions = new FoodAssertions(page);

    await page.goto(`${BASE_URL}${data.pagePath}`);
    await pageObject.waitForFoodPageToLoad();
    await assertions.expectProductCountGreaterThan(0);

    const subtotalBefore = await pageObject.getSubtotalAmount();
    await pageObject.clickAddProductByIndex(data.defaultProductIndex);

    const subtotalAfter = await pageObject.getSubtotalAmount();
    await expect(subtotalAfter).not.toBe(subtotalBefore);
    await expect(subtotalAfter).not.toBe("");
    await assertions.expectOrderSummaryVisible();
  });

  test("Food · UK · Allergens information can be opened", async ({ page }) => {
    await allure.story("Allergens information is accessible from the food page");

    const data = getFoodData();
    const pageObject = new FoodPage(page);
    const assertions = new FoodAssertions(page);

    await page.goto(`${BASE_URL}${data.pagePath}`);
    await pageObject.waitForFoodPageToLoad();
    await pageObject.openAllergensInformation();
    await assertions.expectAllergensInformationVisible();
  });
});
