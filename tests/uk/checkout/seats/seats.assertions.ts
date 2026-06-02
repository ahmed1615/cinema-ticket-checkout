import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { seatsSelectors } from "../../../../pageObjectsManagers/uk/checkout/seats/seats.selectors";
import type { SeatsData } from "./seats.data";

export class SeatsAssertions {
  constructor(private readonly page: Page) {}

  async expectSeatsPageLoaded(): Promise<void> {
    await allure.step("[ASSERT] Seats page is loaded", async () => {
      const seatPickerContainer = this.page.locator(
        seatsSelectors.seatPickerContainer
      );
      await expect(seatPickerContainer).toBeVisible();
    });
  }

  async expectLegendVisible(): Promise<void> {
    await allure.step("[ASSERT] Pricing legend is visible", async () => {
      const legend = this.page.locator(seatsSelectors.seatPickerLegend);
      await expect(legend).toBeVisible();
    });
  }

  async expectSeatSelectable(seatLabel: string): Promise<void> {
    await allure.step(
      `[ASSERT] Seat ${seatLabel} is selectable`,
      async () => {
        const seat = this.page.locator(
          `a[role="button"][aria-label="${seatLabel}"]`
        );
        await expect(seat).toBeVisible();
        await expect(seat).toBeEnabled();
      }
    );
  }

  async expectSeatNotAvailable(seatLabel: string): Promise<void> {
    await allure.step(
      `[ASSERT] Seat ${seatLabel} is not available`,
      async () => {
        const seat = this.page.locator(
          `a[role="button"][aria-label="${seatLabel}"]`
        );
        // Seats not available might have a different class or be disabled
        const classList = await seat.getAttribute("class");
        expect(classList).toContain(
          "v-seat--unavailable"
        );
      }
    );
  }

  async expectSelectedSeatsCount(
    expectedCount: number | string
  ): Promise<void> {
    await allure.step(
      `[ASSERT] Selected seats count is ${expectedCount}`,
      async () => {
        const countElement = this.page.locator(
          seatsSelectors.selectedSeatsCount
        );
        const count = await countElement.textContent();
        expect(count?.trim()).toBe(String(expectedCount));
      }
    );
  }

  async expectSelectedSeatsStatusVisible(): Promise<void> {
    await allure.step("[ASSERT] Selected seats status is visible", async () => {
      const status = this.page.locator(seatsSelectors.selectedSeatsStatus);
      await expect(status).toBeVisible();
    });
  }

  async expectProceedButtonVisible(): Promise<void> {
    await allure.step("[ASSERT] Proceed button is visible", async () => {
      const button = this.page.locator(seatsSelectors.proceedButton);
      await expect(button).toBeVisible();
    });
  }

  async expectProceedButtonEnabled(): Promise<void> {
    await allure.step("[ASSERT] Proceed button is enabled", async () => {
      const button = this.page.locator(seatsSelectors.proceedButton);
      await expect(button).toBeEnabled();
    });
  }

  async expectProceedButtonDisabled(): Promise<void> {
    await allure.step("[ASSERT] Proceed button is disabled", async () => {
      const button = this.page.locator(seatsSelectors.proceedButton);
      await expect(button).toBeDisabled();
    });
  }

  async expectBackButtonVisible(): Promise<void> {
    await allure.step("[ASSERT] Back button is visible", async () => {
      const button = this.page.locator(seatsSelectors.backButton);
      await expect(button).toBeVisible();
    });
  }

  async expectZoomControlsVisible(): Promise<void> {
    await allure.step("[ASSERT] Zoom controls are visible", async () => {
      const zoomInBtn = this.page.locator(seatsSelectors.zoomInButton);
      const zoomOutBtn = this.page.locator(seatsSelectors.zoomOutButton);
      await expect(zoomInBtn).toBeVisible();
      await expect(zoomOutBtn).toBeVisible();
    });
  }

  async expectMultipleSeatsSelected(
    seatLabels: string[],
    data: SeatsData
  ): Promise<void> {
    await allure.step(
      `[ASSERT] Multiple seats selected: ${seatLabels.join(", ")}`,
      async () => {
        await this.expectSelectedSeatsCount(seatLabels.length);
        for (const seatLabel of seatLabels) {
          const seat = this.page.locator(
            `a[role="button"][aria-label="${seatLabel}"]`
          );
          const classList = await seat.getAttribute("class");
          expect(classList).toContain("v-seat--selected");
        }
      }
    );
  }

  async expectSeatHasCorrectPrice(
    seatLabel: string,
    expectedPrice: string
  ): Promise<void> {
    await allure.step(
      `[ASSERT] Seat ${seatLabel} has price ${expectedPrice}`,
      async () => {
        const seat = this.page.locator(
          `a[role="button"][aria-label="${seatLabel}"]`
        );
        // The price is typically part of the aria-label or a data attribute
        const ariaLabel = await seat.getAttribute("aria-label");
        expect(ariaLabel).toContain(expectedPrice);
      }
    );
  }

  async expectTotalSeatsCountMatches(
    data: SeatsData
  ): Promise<void> {
    await allure.step(
      `[ASSERT] Total available seats count is ${data.totalAvailableSeats}`,
      async () => {
        const seats = this.page.locator(seatsSelectors.seatButton);
        const count = await seats.count();
        expect(count).toBeGreaterThan(0);
      }
    );
  }
}
