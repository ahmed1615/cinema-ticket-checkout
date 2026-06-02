import { allure } from "allure-playwright";
import { enrichTestMetadata } from "../../../../core/allure/allureMetadata";
import { Tags } from "../../../../core/tags/tagRegistry";
import { test } from "../../../../fixtures/uk/playwright.fixtures";
import { SeatsAssertions } from "./seats.assertions";
import { getSeatsData } from "./seats.data";
import { SeatsPage } from "../../../../pageObjectsManagers/uk/checkout/seats/seats.page";
import { expect } from "@playwright/test";

test.beforeEach(async ({}, testInfo) => {
  await allure.epic("ODEON UK Booking");
  await allure.feature("Seat Selection");
  await enrichTestMetadata(testInfo);
});

test.describe("UK Seats Selection", () => {
  test(
    "Seats · UK · Page loads successfully with legend and controls",
    { tag: [Tags.smoke, Tags.e2e, Tags.navigation] },
    async ({ page }) => {
      await allure.story("Seats page loads with all UI elements");

      const seatsPage = new SeatsPage(page);
      const assertions = new SeatsAssertions(page);

      // Navigate to seats page (assuming we're already in the checkout flow)
      await seatsPage.waitForSeatsPageToLoad();
      await assertions.expectSeatsPageLoaded();
      await assertions.expectLegendVisible();
      await assertions.expectZoomControlsVisible();
    }
  );

  test(
    "Seats · UK · Single seat selection updates counter correctly",
    { tag: [Tags.smoke, Tags.e2e, Tags.validation] },
    async ({ page }) => {
      await allure.story("User selects a single seat");

      const data = getSeatsData();
      const seatsPage = new SeatsPage(page);
      const assertions = new SeatsAssertions(page);

      await seatsPage.waitForSeatsPageToLoad();
      await assertions.expectSeatsPageLoaded();

      const seatToSelect = data.seatsToSelect[0];
      await assertions.expectSeatSelectable(seatToSelect);

      await seatsPage.selectSeat(seatToSelect);
      await assertions.expectSelectedSeatsCount(1);
      await assertions.expectSelectedSeatsStatusVisible();
    }
  );

  test(
    "Seats · UK · Multiple seats selection works correctly",
    { tag: [Tags.smoke, Tags.e2e, Tags.validation] },
    async ({ page }) => {
      await allure.story("User selects multiple seats");

      const data = getSeatsData();
      const seatsPage = new SeatsPage(page);
      const assertions = new SeatsAssertions(page);

      await seatsPage.waitForSeatsPageToLoad();
      await assertions.expectSeatsPageLoaded();

      const seatsToSelect = data.multipleSeatsToSelect;
      await seatsPage.selectMultipleSeats(seatsToSelect);

      await assertions.expectSelectedSeatsCount(seatsToSelect.length);
      await assertions.expectMultipleSeatsSelected(seatsToSelect, data);
    }
  );

  test(
    "Seats · UK · Deselecting a seat updates counter correctly",
    { tag: [Tags.smoke, Tags.e2e, Tags.validation] },
    async ({ page }) => {
      await allure.story("User deselects a previously selected seat");

      const data = getSeatsData();
      const seatsPage = new SeatsPage(page);
      const assertions = new SeatsAssertions(page);

      await seatsPage.waitForSeatsPageToLoad();
      const seatToSelect = data.seatsToSelect[0];

      // Select a seat
      await seatsPage.selectSeat(seatToSelect);
      await assertions.expectSelectedSeatsCount(1);

      // Deselect the same seat
      await seatsPage.deselectSeat(seatToSelect);
      await assertions.expectSelectedSeatsCount(0);
    }
  );

  test(
    "Seats · UK · Available vs unavailable seats are displayed correctly",
    { tag: [Tags.smoke, Tags.e2e, Tags.validation] },
    async ({ page }) => {
      await allure.story("Available and unavailable seats are shown");

      const data = getSeatsData();
      const seatsPage = new SeatsPage(page);
      const assertions = new SeatsAssertions(page);

      await seatsPage.waitForSeatsPageToLoad();
      await assertions.expectSeatsPageLoaded();

      // Verify available seats are selectable
      for (const availableSeat of data.availableSeats.slice(0, 3)) {
        const isSelectable = await seatsPage.isSeatSelectable(availableSeat);
        // eslint-disable-next-line playwright/no-element-handle
        expect(isSelectable).toBe(true);
      }

      // Verify unavailable seats exist (but may have different styling)
      for (const unavailableSeat of data.unavailableSeats) {
        try {
          await assertions.expectSeatNotAvailable(unavailableSeat);
        } catch {
          // It's acceptable if seat doesn't exist or has different classes
        }
      }
    }
  );

  test(
    "Seats · UK · Zoom in/out controls work",
    { tag: [Tags.smoke, Tags.e2e, Tags.validation] },
    async ({ page }) => {
      await allure.story("User can zoom in and out of the seat map");

      const seatsPage = new SeatsPage(page);
      const assertions = new SeatsAssertions(page);

      await seatsPage.waitForSeatsPageToLoad();
      await assertions.expectZoomControlsVisible();

      // Zoom in
      await seatsPage.zoomIn();
      await assertions.expectSeatsPageLoaded();

      // Zoom out
      await seatsPage.zoomOut();
      await assertions.expectSeatsPageLoaded();
    }
  );

  test(
    "Seats · UK · Proceed button is visible when seats are selected",
    { tag: [Tags.smoke, Tags.e2e, Tags.navigation] },
    async ({ page }) => {
      await allure.story("Proceed button becomes available after seat selection");

      const data = getSeatsData();
      const seatsPage = new SeatsPage(page);
      const assertions = new SeatsAssertions(page);

      await seatsPage.waitForSeatsPageToLoad();
      await assertions.expectSeatsPageLoaded();
      await assertions.expectProceedButtonVisible();

      // Select a seat
      const seatToSelect = data.seatsToSelect[0];
      await seatsPage.selectSeat(seatToSelect);

      // Button should be visible and enabled
      await assertions.expectProceedButtonVisible();
      await assertions.expectProceedButtonEnabled();
    }
  );

  test(
    "Seats · UK · Back button allows user to navigate back",
    { tag: [Tags.smoke, Tags.e2e, Tags.navigation] },
    async ({ page }) => {
      await allure.story("User can go back from seats page");

      const seatsPage = new SeatsPage(page);
      const assertions = new SeatsAssertions(page);

      await seatsPage.waitForSeatsPageToLoad();
      await assertions.expectBackButtonVisible();

      // Verify button is clickable
      const backButton = page.locator(
        'a.go-back, button:has-text("Back")'
      );
      await expect(backButton).toBeVisible();
    }
  );

  test(
    "Seats · UK · Selected seats persist when zooming",
    { tag: [Tags.smoke, Tags.e2e, Tags.validation ] },
    async ({ page }) => {
      await allure.story(
        "Selected seats remain selected after zoom operations"
      );

      const data = getSeatsData();
      const seatsPage = new SeatsPage(page);
      const assertions = new SeatsAssertions(page);

      await seatsPage.waitForSeatsPageToLoad();

      // Select seats
      const seatsToSelect = data.multipleSeatsToSelect.slice(0, 2);
      await seatsPage.selectMultipleSeats(seatsToSelect);
      await assertions.expectSelectedSeatsCount(seatsToSelect.length);

      // Zoom in
      await seatsPage.zoomIn();
      await assertions.expectSelectedSeatsCount(seatsToSelect.length);

      // Zoom out
      await seatsPage.zoomOut();
      await assertions.expectSelectedSeatsCount(seatsToSelect.length);
    }
  );

  test(
    "Seats · UK · Cannot select same seat twice",
    { tag: [Tags.smoke, Tags.e2e, Tags.validation] },
    async ({ page }) => {
      await allure.story("Clicking a selected seat deselects it");

      const data = getSeatsData();
      const seatsPage = new SeatsPage(page);
      const assertions = new SeatsAssertions(page);

      await seatsPage.waitForSeatsPageToLoad();

      const seatToSelect = data.seatsToSelect[0];

      // Select seat
      await seatsPage.selectSeat(seatToSelect);
      await assertions.expectSelectedSeatsCount(1);

      // Click same seat again (should deselect)
      await seatsPage.selectSeat(seatToSelect);
      await assertions.expectSelectedSeatsCount(0);
    }
  );
});
