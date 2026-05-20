/**
 * Seat Picker Page — Page Object for Seat Selection Screen
 */

import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { seatPickerSelectors } from "./seatPicker.selectors";

export class SeatPickerPage {
  private readonly webActions: WebActions;

  /**
   * @param page - Playwright Page instance (injected by fixture)
   */
  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  /**
   * Navigate to the seat picker page.
   *
   * @param showtimeId - The showtime ID (format: cinema-session)
   */
  async navigateToSeatPicker(showtimeId: string): Promise<void> {
    await allure.step("[NAV] Navigate to Seat Picker", async () => {
      await this.webActions.navigateTo(
        `/compra/butacas/?showtimeId=${showtimeId}`,
      );
    });
  }

  /**
   * Wait for the page to be fully loaded.
   */
  async waitForPageLoaded(timeout: number = 20000): Promise<void> {
    await allure.step("[WAIT] Wait for seat picker page loaded", async () => {
      await this.webActions.waitForVisible(
        seatPickerSelectors.mainContainer,
        timeout,
        "seatPickerContainer",
      );

      await this.webActions.waitForVisible(
        seatPickerSelectors.seatMapSvg,
        timeout,
        "seatMapSvg",
      );
    });
  }

  /**
   * Check if the main container is visible.
   */
  async isContainerVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check seat picker container visibility",
      async () => {
        return await this.webActions.isVisible(
          seatPickerSelectors.mainContainer,
        );
      },
    );
  }

  /**
   * Get main heading text.
   */
  async getMainHeadingText(): Promise<string> {
    return await allure.step("[DATA] Get main heading text", async () => {
      return await this.webActions.getText(
        seatPickerSelectors.mainHeading,
      );
    });
  }

  /**
   * Get movie title.
   */
  async getMovieTitle(): Promise<string> {
    return await allure.step("[DATA] Get movie title", async () => {
      return await this.webActions.getText(
        seatPickerSelectors.movieTitle,
      );
    });
  }

  /**
   * Get cinema name.
   */
  async getCinemaName(): Promise<string> {
    return await allure.step("[DATA] Get cinema name", async () => {
      return await this.webActions.getText(
        seatPickerSelectors.cinemaName,
      );
    });
  }

  /**
   * Get room name.
   */
  async getRoomName(): Promise<string> {
    return await allure.step("[DATA] Get room name", async () => {
      return await this.webActions.getText(
        seatPickerSelectors.roomName,
      );
    });
  }

  /**
   * Get session date and time.
   */
  async getSessionDateTime(): Promise<string> {
    return await allure.step("[DATA] Get session date and time", async () => {
      return await this.webActions.getText(
        seatPickerSelectors.sessionDateTime,
      );
    });
  }

  /**
   * Get movie duration.
   */
  async getDuration(): Promise<string> {
    return await allure.step("[DATA] Get duration", async () => {
      return await this.webActions.getText(
        seatPickerSelectors.duration,
      );
    });
  }

  /**
   * Check if seat map is visible.
   */
  async isSeatMapVisible(): Promise<boolean> {
    return await allure.step("[WAIT] Check seat map visibility", async () => {
      return await this.webActions.isVisible(
        seatPickerSelectors.seatMapSvg,
      );
    });
  }

  /**
   * Check if D-BOX indicator is visible.
   */
  async isDBoxIndicatorVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check D-BOX indicator visibility",
      async () => {
        return await this.webActions.isVisible(
          seatPickerSelectors.dboxIndicator,
        );
      },
    );
  }

  /**
   * Check if attribute legend button is visible.
   */
  async isAttributeLegendVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check attribute legend visibility",
      async () => {
        return await this.webActions.isVisible(
          seatPickerSelectors.mobilityMessageButton,
        );
      },
    );
  }

  /**
   * Click attribute legend button.
   */
  async clickAttributeLegend(): Promise<void> {
    await allure.step("[ACT] Click attribute legend button", async () => {
      await this.webActions.click(
        seatPickerSelectors.mobilityMessageButton,
        "mobilityMessageButton",
      );
    });
  }

  /**
   * Check if zoom in button is visible.
   */
  async isZoomInButtonVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check zoom in button visibility",
      async () => {
        return await this.webActions.isVisible(
          seatPickerSelectors.zoomInButton,
        );
      },
    );
  }

  /**
   * Check if zoom out button is visible.
   */
  async isZoomOutButtonVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check zoom out button visibility",
      async () => {
        return await this.webActions.isVisible(
          seatPickerSelectors.zoomOutButton,
        );
      },
    );
  }

  /**
   * Click zoom in button.
   */
  async clickZoomIn(): Promise<void> {
    await allure.step("[ACT] Click zoom in button", async () => {
      await this.webActions.click(
        seatPickerSelectors.zoomInButton,
        "zoomInButton",
      );
    });
  }

  /**
   * Click zoom out button.
   */
  async clickZoomOut(): Promise<void> {
    await allure.step("[ACT] Click zoom out button", async () => {
      await this.webActions.click(
        seatPickerSelectors.zoomOutButton,
        "zoomOutButton",
      );
    });
  }

  /**
   * Click reset zoom button.
   */
  async clickResetZoom(): Promise<void> {
    await allure.step("[ACT] Click reset zoom button", async () => {
      await this.webActions.click(
        seatPickerSelectors.resetZoomButton,
        "resetZoomButton",
      );
    });
  }

  /**
   * Get selected seats text.
   */
  async getSelectedSeatsText(): Promise<string> {
    return await allure.step("[DATA] Get selected seats text", async () => {
      return await this.webActions.getText(
        seatPickerSelectors.selectedSeatsText,
      );
    });
  }

  /**
   * Check if continue button is visible.
   */
  async isContinueButtonVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check continue button visibility",
      async () => {
        return await this.webActions.isVisible(
          seatPickerSelectors.continueButton,
        );
      },
    );
  }

  /**
   * Click continue button.
   */
  async clickContinue(): Promise<void> {
    await allure.step("[ACT] Click continue button", async () => {
      await this.webActions.click(
        seatPickerSelectors.continueButton,
        "continueButton",
      );
    });
  }

  /**
   * Click back button.
   */
  async clickBack(): Promise<void> {
    await allure.step("[ACT] Click back button", async () => {
      await this.webActions.click(
        seatPickerSelectors.backButton,
        "backButton",
      );
    });
  }

  /**
   * Get workflow step indicator text.
   */
  async getStepIndicatorInfo(): Promise<string> {
    return await allure.step("[DATA] Get workflow step info", async () => {
      return await this.webActions.getText(
        seatPickerSelectors.workflowStepper,
      );
    });
  }

  /**
   * Check if Asientos step is visible.
   */
  async isAsientosStepVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check Asientos step visibility",
      async () => {
        return await this.webActions.isVisible(
          seatPickerSelectors.asientosStepIndicator,
        );
      },
    );
  }

  /**
   * Check if Registro step is visible.
   */
  async isRegistroStepVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check Registro step visibility",
      async () => {
        return await this.webActions.isVisible(
          seatPickerSelectors.registroStepIndicator,
        );
      },
    );
  }

  /**
   * Check if seat selection container is visible.
   */
  async isSelectedSeatsContainerVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check selected seats container visibility",
      async () => {
        return await this.webActions.isVisible(
          seatPickerSelectors.selectedSeatsContainer,
        );
      },
    );
  }

  /**
   * Check if Luxe area is visible.
   */
  async isLuxeAreaVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check Luxe area visibility",
      async () => {
        return await this.webActions.isVisible(
          seatPickerSelectors.luxeArea,
        );
      },
    );
  }

  /**
   * Check if D-BOX area is visible.
   */
  async isDBoxAreaVisible(): Promise<boolean> {
    return await allure.step(
      "[WAIT] Check D-BOX area visibility",
      async () => {
        return await this.webActions.isVisible(
          seatPickerSelectors.dboxArea,
        );
      },
    );
  }
}