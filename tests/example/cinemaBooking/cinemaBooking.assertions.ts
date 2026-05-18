import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { cinemaBookingSelectors } from "../../../pageObjectsManagers/example/cinemaBooking/cinemaBooking.selectors";
import type { CinemaBookingData } from "./cinemaBooking.data";

export class CinemaBookingAssertions {
  constructor(private readonly page: Page) {}

  async expectHoyDateSelected(data: CinemaBookingData): Promise<void> {
    await allure.step("[ASSERT] HOY date is selected", async () => {
      const hoyButton = this.page.locator(
        cinemaBookingSelectors.hoySelectedDateButton,
      );
      await expect(hoyButton).toBeVisible();
      await expect(hoyButton).toHaveClass(
        new RegExp(data.selectedDateClassToken),
      );
    });
  }
}
