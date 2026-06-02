import { test } from "../../../fixtures/uk/playwright.fixtures";
import { CinemasAssertions } from "./cinemas.assertions";
import { getCinemasData } from "./cinemas.data";

test.describe("UK Cinemas Page", () => {
  test("should search Arkham and select first available showtime", async ({
    homePage,
    cinemas,
    page,
  }) => {
    const data = getCinemasData();
    const assertions = new CinemasAssertions(page, cinemas);

    await homePage.navigateToHome("https://stage-web.ocgtest.uk/");
    await homePage.gotoCinemas();
    await cinemas.waitForLoaded();
    await assertions.expectLandedOnCinemas(data);
    await cinemas.searchCinemaByName(data.searchCinemaName);
    await cinemas.clickFirstCinemaInList();
    await cinemas.clickFirstShowtimeDetailWrapper();

    await assertions.expectNavigatedToSeatPicker(data);
    await page.waitForTimeout(5000);
  });
});
