import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { CinemasPage } from "../../../pageObjectsManagers/uk/cinemas/cinemas.page";
import type { CinemasData } from "./cinemas.data";

export class CinemasAssertions {
  constructor(
    private readonly page: Page,
    private readonly cinemasPage: CinemasPage,
  ) {}

  async expectLandedOnCinemas(data: CinemasData): Promise<void> {
    await allure.step("[ASSERT] Landed on Cinemas page", async () => {
      await expect(this.page).toHaveURL(
        new RegExp(data.expectedCinemasUrlPart, "i"),
      );
      await expect(await this.cinemasPage.isHeadingVisible()).toBe(true);
    });
  }

  async expectNavigatedToSeatPicker(data: CinemasData): Promise<void> {
    await allure.step("[ASSERT] Navigated to Seat Picker after showtime click", async () => {
      await expect(this.page).toHaveURL(
        new RegExp(data.expectedSeatPickerUrlPart, "i"),
      );
    });
  }
}
