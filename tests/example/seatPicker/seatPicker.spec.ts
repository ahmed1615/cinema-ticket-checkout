import {allure} from "allure-playwright";
import { enrichTestMetadata } from "../../../core/allure/allureMetadata";
import { Tags } from "../../../core/tags/tagRegistry";
import { test } from "../../../fixtures/example/playwright.fixtures";
import { SeatPickerAssertions } from "./seatPicker.assertions";
import { getSeatPickerData } from "./seatPicker.data";

test.beforeEach(async ({}, testInfo) => {
  await allure.epic("Playwright Agentic Framework");
  await allure.feature("Seat Picker");
  await enrichTestMetadata(testInfo);
});

test.describe("Seat Picker - Spain", () => {
  test(
    "Seat Picker · Spain · Validate seat picker page content",
    { tag: [Tags.smoke, Tags.e2e, Tags.validation, Tags.example] },
    async ({ seatPicker, page }) => {
      await allure.story("Spain seat picker content validation");
      const seatPickerData = getSeatPickerData();
      const seatPickerAssertions = new SeatPickerAssertions(page);
      
      await seatPicker.navigateToSeatPicker("138-43805");
      await seatPicker.waitForPageLoaded();

      await seatPickerAssertions.expectSeatPickerVisible();
      await seatPickerAssertions.expectMainHeading(seatPickerData.mainHeading);
      await seatPickerAssertions.expectMovieTitle(seatPickerData.movieTitle);
      await seatPickerAssertions.expectCinemaName(seatPickerData.cinemaName);
      await seatPickerAssertions.expectRoomName(seatPickerData.roomName);
      await seatPickerAssertions.expectSessionDateTime(
        seatPickerData.sessionDateTime,
      );
      await seatPickerAssertions.expectDuration(seatPickerData.duration);
      await seatPickerAssertions.expectSelectedSeatsText(seatPickerData.selectedSeatsText);
      await seatPickerAssertions.expectDBoxIndicatorVisible();
      await seatPickerAssertions.expectWorkflowStepperVisible();
      await seatPickerAssertions.expectAsientosStepActive();
      await seatPickerAssertions.expectLuxeAreaVisible();
      await seatPickerAssertions.expectSeatMapVisible();
      await seatPickerAssertions.expectScreenVisible();
      await seatPickerAssertions.expectZoomControlsVisible();
      await seatPickerAssertions.expectZoomInButtonVisible();
      await seatPickerAssertions.expectZoomOutButtonVisible();
      await seatPickerAssertions.expectSelectedSeatsContainerVisible();
      await seatPickerAssertions.expectAvailableSeatsExist();
      await seatPickerAssertions.expectWheelchairSeatsExist();
      await seatPickerAssertions.expectCompanionSeatsExist();
    },
  );
});