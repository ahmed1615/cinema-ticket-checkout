import { allure } from "allure-playwright";
import { enrichTestMetadata } from "../../../core/allure/allureMetadata";
import { Tags } from "../../../core/tags/tagRegistry";
import { test } from "../../../fixtures/example/playwright.fixtures";
import { CinemaBookingAssertions } from "./cinemaBooking.assertions";
import { getCinemaBookingData } from "./cinemaBooking.data";

test.beforeEach(async ({}, testInfo) => {
  await allure.epic("Playwright Agentic Framework");
  await allure.feature("Cinema Booking");
  await enrichTestMetadata(testInfo);
});

test.describe("Cinema Booking - Spain", () => {
  test(
    "Cinema Booking · Spain · HOY is selected after movie flow",
    { tag: [Tags.smoke, Tags.e2e, Tags.navigation, Tags.example] },
    async ({ cinemaBooking, page }) => {
      await allure.story("Spain cinema booking flow");

      const data = getCinemaBookingData();
      const assertions = new CinemaBookingAssertions(page);

      await cinemaBooking.navigateToCinemaHome();
      await cinemaBooking.clickCineMenu();
      await cinemaBooking.clickOasizCinema();
      await cinemaBooking.clickMoviesInput();
      await cinemaBooking.clickTheMarvelsMovie();
      await cinemaBooking.clickBuyTickets();
      await cinemaBooking.clickUnderstood();

      await assertions.expectHoyDateSelected(data);
    },
  );
});
