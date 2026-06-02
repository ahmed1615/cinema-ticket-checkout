/**
 * Example Platform Fixtures
 *
 * Provides dependency injection for all Page Object classes used in the example specs.
 * Import `test` from this file — NEVER from '@playwright/test' directly.
 *
 * HOW TO CUSTOMIZE:
 * 1. Import your new Page Objects at the top
 * 2. Add corresponding entries to `ExampleFixtures` type
 * 3. Add a fixture definition inside `test = base.extend<ExampleFixtures>({...})`
 *
 * @see https://playwright.dev/docs/test-fixtures
 */

import { test as base } from "@playwright/test";
import { WebActions } from "../../core/webactions/webActions";
import { createContext } from "../shared/contextFactory";
import { getExampleConfig } from "../../config/environments";
import { FooterPage } from "../../pageObjectsManagers/example/footer/footer.page";
import { HomePagePage } from "../../pageObjectsManagers/example/homePage/homePage.page";
import { CinemaBookingPage } from "../../pageObjectsManagers/example/cinemaBooking/cinemaBooking.page";
import { SeatPickerPage } from "@pageObjects/spain/booking/elegirAsiento/seatPicker.page";
import { ExperienciasPage } from "@pageObjects/spain/experiencias/experiencias.page";
import { PromocionesPage } from "@pageObjects/spain/promociones/promociones.page";

type ExampleFixtures = {
  /** Raw WebActions wrapper — inject when you need low-level browser control */
  webActions: WebActions;
  /** Home page Page Object */
  homePage: HomePagePage;
  /** Footer Page Object */
  footer: FooterPage;
  /** Cinema booking Page Object */
  cinemaBooking: CinemaBookingPage;
  /** Seat picker Page Object */
  seatPicker: SeatPickerPage;
  /** Experiencias page Page Object */
  experienciasPage: ExperienciasPage;
  /** Promotions page Page Object */
  promotionsPage: PromocionesPage;
};

export const test = base.extend<ExampleFixtures>({
  // Override the default context with our factory
  // Add storageStatePath here when you need authenticated sessions
  context: async ({ browser }, use) => {
    const env = process.env.TEST_ENV;
    const config = getExampleConfig(env);
    const context = await createContext(browser, {
      baseURL: config.baseUrl,
      locale: config.locale ?? "en-US",
    });
    await use(context);
    await context.close();
  },

  // Derive page from the overridden context
  page: async ({ context }, use) => {
    const page = await context.newPage();
    await use(page);
    await page.close();
  },

  webActions: async ({ page }, use) => {
    const webActions = new WebActions(page);
    await use(webActions);
  },

  homePage: async ({ page }, use) => {
    const homePage = new HomePagePage(page);
    await use(homePage);
  },

  footer: async ({ page }, use) => {
    const footer = new FooterPage(page);
    await use(footer);
  },

  cinemaBooking: async ({ page }, use) => {
    const cinemaBooking = new CinemaBookingPage(page);
    await use(cinemaBooking);
  },

  seatPicker: async ({ page }, use) => {
    const seatPicker = new SeatPickerPage(page);
    await use(seatPicker);
  },

  experienciasPage: async ({ page }, use) => {
    const experienciasPage = new ExperienciasPage(page);
    await use(experienciasPage);
  },

  promotionsPage: async ({ page }, use) => {
    const promotionsPage = new PromocionesPage(page);
    await use(promotionsPage);
  }
});

export { expect } from "@playwright/test";
