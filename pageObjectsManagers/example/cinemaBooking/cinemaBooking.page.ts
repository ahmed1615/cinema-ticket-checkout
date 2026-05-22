import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { getExampleUrls } from "../../../config/urls";
import { WebActions } from "../../../core/webactions/webActions";
import { cinemaBookingSelectors } from "./cinemaBooking.selectors";

export class CinemaBookingPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async navigateToCinemaHome(env?: string): Promise<void> {
    await allure.step("[NAV] Navigate to Spain cinema home", async () => {
      const { home } = getExampleUrls(env);
      await this.webActions.navigateTo(home);
    });
  }

  async clickCineMenu(): Promise<void> {
    await allure.step("[ACT] Click Cine menu", async () => {
      await this.webActions.waitForVisible(
        cinemaBookingSelectors.cineMenu,
        20000,
        "cineMenu",
      );
      await this.webActions.click(cinemaBookingSelectors.cineMenu, "cineMenu");
    });
  }

  async clickOasizCinema(): Promise<void> {
    await allure.step("[ACT] Click Oasiz cinema", async () => {
      await this.webActions.waitForVisible(
        cinemaBookingSelectors.oasizCinemaOption,
        20000,
        "oasizCinemaOption",
      );
      await this.webActions.click(
        cinemaBookingSelectors.oasizCinemaOption,
        "oasizCinemaOption",
      );
    });
  }

  async clickMoviesInput(): Promise<void> {
    await allure.step("[ACT] Click Peliculas input", async () => {
      await this.webActions.waitForVisible(
        cinemaBookingSelectors.moviesInput,
        20000,
        "moviesInput",
      );
      await this.webActions.click(
        cinemaBookingSelectors.moviesInput,
        "moviesInput",
      );
    });
  }

  async clickTheMarvelsMovie(): Promise<void> {
    await allure.step("[ACT] Click The Marvels movie", async () => {
      await this.webActions.waitForVisible(
        cinemaBookingSelectors.theMarvelsOption,
        20000,
        "theMarvelsOption",
      );
      await this.webActions.click(
        cinemaBookingSelectors.theMarvelsOption,
        "theMarvelsOption",
      );
    });
  }

  async clickBuyTickets(): Promise<void> {
    await allure.step("[ACT] Click Comprar entradas", async () => {
      await this.webActions.waitForVisible(
        cinemaBookingSelectors.buyTicketsButton,
        20000,
        "buyTicketsButton",
      );
      await this.webActions.click(
        cinemaBookingSelectors.buyTicketsButton,
        "buyTicketsButton",
      );
    });
  }

  async clickUnderstood(): Promise<void> {
    await allure.step("[ACT] Click Entendido confirmation", async () => {
      await this.webActions.waitForVisible(
        cinemaBookingSelectors.understoodButton,
        20000,
        "understoodButton",
      );
      await this.webActions.click(
        cinemaBookingSelectors.understoodButton,
        "understoodButton",
      );
    });
  }
}
