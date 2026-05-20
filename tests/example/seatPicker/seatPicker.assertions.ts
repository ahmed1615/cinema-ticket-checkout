import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { allure } from "allure-playwright";

import { seatPickerSelectors } from "../../../pageObjectsManagers/example/seatPicker/seatPicker.selectors";

export class SeatPickerAssertions {
  constructor(private readonly page: Page) {}

  /**
   * Assert seat picker container is visible.
   */
  async expectSeatPickerVisible(): Promise<void> {
    await allure.step(
      "[ASSERT] Seat picker container is visible",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.mainContainer),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert main heading text.
   */
  async expectMainHeading(expectedText: string): Promise<void> {
    await allure.step(
      "[ASSERT] Main heading contains expected text",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.mainHeading),
        ).toContainText(expectedText);
      },
    );
  }

  /**
   * Assert movie title.
   */
  async expectMovieTitle(expectedTitle: string): Promise<void> {
    await allure.step(
      "[ASSERT] Movie title contains expected text",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.movieTitle),
        ).toContainText(expectedTitle);
      },
    );
  }

  /**
   * Assert cinema name.
   */
  async expectCinemaName(expectedCinema: string): Promise<void> {
    await allure.step(
      "[ASSERT] Cinema name contains expected text",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.cinemaName),
        ).toContainText(expectedCinema);
      },
    );
  }

  /**
   * Assert room name.
   */
  async expectRoomName(expectedRoom: string): Promise<void> {
    await allure.step(
      "[ASSERT] Room name contains expected text",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.roomName),
        ).toContainText(expectedRoom);
      },
    );
  }

  /**
   * Assert session date time.
   */
  async expectSessionDateTime(expectedText: string): Promise<void> {
    await allure.step(
      "[ASSERT] Session date time contains expected text",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.sessionDateTime),
        ).toContainText(expectedText);
      },
    );
  }

  /**
   * Assert duration text.
   */
  async expectDuration(expectedDuration: string): Promise<void> {
    await allure.step(
      "[ASSERT] Duration contains expected text",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.duration),
        ).toContainText(expectedDuration);
      },
    );
  }

  /**
   * Assert D-BOX indicator is visible.
   */
  async expectDBoxIndicatorVisible(): Promise<void> {
    await allure.step(
      "[ASSERT] D-BOX indicator is visible",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.dboxIndicator),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert workflow stepper is visible.
   */
  async expectWorkflowStepperVisible(): Promise<void> {
    await allure.step(
      "[ASSERT] Workflow stepper is visible",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.workflowStepper),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert Asientos step is active.
   */
  async expectAsientosStepActive(): Promise<void> {
    await allure.step(
      "[ASSERT] Asientos step is active",
      async () => {
        await expect(
          this.page.locator(
            `${seatPickerSelectors.asientosStepIndicator}.active`,
          ),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert seat map is visible.
   */
  async expectSeatMapVisible(): Promise<void> {
    await allure.step(
      "[ASSERT] Seat map is visible",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.seatMapSvg),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert screen is visible.
   */
  async expectScreenVisible(): Promise<void> {
    await allure.step(
      "[ASSERT] Screen is visible",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.screen),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert zoom controls are visible.
   */
  async expectZoomControlsVisible(): Promise<void> {
    await allure.step(
      "[ASSERT] Zoom controls are visible",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.zoomControls),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert zoom in button is visible.
   */
  async expectZoomInButtonVisible(): Promise<void> {
    await allure.step(
      "[ASSERT] Zoom in button is visible",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.zoomInButton),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert zoom out button is visible.
   */
  async expectZoomOutButtonVisible(): Promise<void> {
    await allure.step(
      "[ASSERT] Zoom out button is visible",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.zoomOutButton),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert selected seats container is visible.
   */
  async expectSelectedSeatsContainerVisible(): Promise<void> {
    await allure.step(
      "[ASSERT] Selected seats container is visible",
      async () => {
        await expect(
          this.page.locator(
            seatPickerSelectors.selectedSeatsContainer,
          ),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert selected seats text.
   */
  async expectSelectedSeatsText(expectedText: string): Promise<void> {
    await allure.step(
      "[ASSERT] Selected seats text contains expected text",
      async () => {
        await expect(
          this.page.locator(
            seatPickerSelectors.selectedSeatsText,
          ),
        ).toContainText(expectedText);
      },
    );
  }

  /**
   * Assert continue button is disabled.
   */
  async expectContinueButtonDisabled(): Promise<void> {
    await allure.step(
      "[ASSERT] Continue button is disabled",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.continueButton),
        ).toBeDisabled();
      },
    );
  }

  /**
   * Assert continue button is enabled.
   */
  async expectContinueButtonEnabled(): Promise<void> {
    await allure.step(
      "[ASSERT] Continue button is enabled",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.continueButton),
        ).toBeEnabled();
      },
    );
  }

  /**
   * Assert Luxe area is visible.
   */
  async expectLuxeAreaVisible(): Promise<void> {
    await allure.step(
      "[ASSERT] Luxe area is visible",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.luxeArea),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert D-BOX area is visible.
   */
  async expectDBoxAreaVisible(): Promise<void> {
    await allure.step(
      "[ASSERT] D-BOX area is visible",
      async () => {
        await expect(
          this.page.locator(seatPickerSelectors.dboxArea),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert available seats exist.
   */
  async expectAvailableSeatsExist(): Promise<void> {
    await allure.step(
      "[ASSERT] Available seats exist",
      async () => {
        await expect(
          this.page.locator(
            seatPickerSelectors.availableSeats,
          ).first(),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert wheelchair seats exist.
   */
  async expectWheelchairSeatsExist(): Promise<void> {
    await allure.step(
      "[ASSERT] Wheelchair seats exist",
      async () => {
        await expect(
          this.page.locator(
            seatPickerSelectors.wheelchairSeats,
          ).first(),
        ).toBeVisible();
      },
    );
  }

  /**
   * Assert companion seats exist.
   */
  async expectCompanionSeatsExist(): Promise<void> {
    await allure.step(
      "[ASSERT] Companion seats exist",
      async () => {
        await expect(
          this.page.locator(
            seatPickerSelectors.companionSeats,
          ).first(),
        ).toBeVisible();
      },
    );
  }
}