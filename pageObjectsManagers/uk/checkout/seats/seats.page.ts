import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../../core/webactions/webActions";
import { seatsSelectors } from "./seats.selectors";

export class SeatsPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  // Navigation Methods
  async waitForSeatsPageToLoad(): Promise<void> {
    await allure.step("[WAIT] Wait for seats page to load", async () => {
      await this.webActions.waitForVisible(
        seatsSelectors.seatPickerContainer,
        20000,
        "seatPickerContainer"
      );
    });
  }

  // Seat Selection Methods
  async selectSeat(seatLabel: string): Promise<void> {
    await allure.step(`[ACT] Select seat ${seatLabel}`, async () => {
      const seatSelector = `a[role="button"][aria-label="${seatLabel}"]`;
      await this.webActions.waitForVisible(seatSelector, 10000, seatLabel);
      await this.webActions.click(seatSelector, seatLabel);
    });
  }

  async deselectSeat(seatLabel: string): Promise<void> {
    await allure.step(`[ACT] Deselect seat ${seatLabel}`, async () => {
      const seatSelector = `a[role="button"][aria-label="${seatLabel}"]`;
      await this.webActions.waitForVisible(seatSelector, 10000, seatLabel);
      await this.webActions.click(seatSelector, seatLabel);
    });
  }

  async selectMultipleSeats(seatLabels: string[]): Promise<void> {
    await allure.step(`[ACT] Select multiple seats: ${seatLabels.join(", ")}`, async () => {
      for (const seatLabel of seatLabels) {
        await this.selectSeat(seatLabel);
      }
    });
  }

  // Zoom Methods
  async zoomIn(): Promise<void> {
    await allure.step("[ACT] Zoom in", async () => {
      await this.webActions.waitForVisible(
        seatsSelectors.zoomInButton,
        10000,
        "zoomInButton"
      );
      await this.webActions.click(seatsSelectors.zoomInButton, "zoomInButton");
    });
  }

  async zoomOut(): Promise<void> {
    await allure.step("[ACT] Zoom out", async () => {
      await this.webActions.waitForVisible(
        seatsSelectors.zoomOutButton,
        10000,
        "zoomOutButton"
      );
      await this.webActions.click(seatsSelectors.zoomOutButton, "zoomOutButton");
    });
  }

  // Legend/Pricing Methods
  async waitForLegendToLoad(): Promise<void> {
    await allure.step("[WAIT] Wait for legend to load", async () => {
      await this.webActions.waitForVisible(
        seatsSelectors.seatPickerLegend,
        10000,
        "seatPickerLegend"
      );
    });
  }

  // Selected Seats Status Methods
  async getSelectedSeatsCount(): Promise<string> {
    let count = "";
    await allure.step("[GET] Get selected seats count", async () => {
      const countElement = this.webActions.page.locator(
        seatsSelectors.selectedSeatsCount
      );
      count = await countElement.textContent() || " ";
    });
    return count;
  }

  async isSelectedSeatsStatusVisible(): Promise<boolean> {
    let isVisible = false;
    await allure.step("[CHK] Check if selected seats status is visible", async () => {
      isVisible = await this.webActions.isVisible(seatsSelectors.selectedSeatsStatus);
    });
    return isVisible;
  }

  // Navigation Methods
  async clickProceedButton(): Promise<void> {
    await allure.step("[ACT] Click proceed button", async () => {
      await this.webActions.waitForVisible(
        seatsSelectors.proceedButton,
        10000,
        "proceedButton"
      );
      await this.webActions.click(seatsSelectors.proceedButton, "proceedButton");
    });
  }

  async clickBackButton(): Promise<void> {
    await allure.step("[ACT] Click back button", async () => {
      await this.webActions.waitForVisible(
        seatsSelectors.backButton,
        10000,
        "backButton"
      );
      await this.webActions.click(seatsSelectors.backButton, "backButton");
    });
  }

  // Utility Methods
  async getSeatElement(seatLabel: string) {
    const seatSelector = `a[role="button"][aria-label="${seatLabel}"]`;
    return this.webActions.page.locator(seatSelector);
  }

  async isSeatSelectable(seatLabel: string): Promise<boolean> {
    const seatElement = await this.getSeatElement(seatLabel);
    return await seatElement.isVisible();
  }
}
