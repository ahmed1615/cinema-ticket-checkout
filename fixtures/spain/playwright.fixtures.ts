/**
 * Spain Platform Fixtures
 *
 * Provides dependency injection for all Spain Page Objects.
 * Import `test` from this file — NEVER from '@playwright/test' directly.
 */

import { test as base } from "@playwright/test";
import { WebActions } from "../../core/webactions/webActions";
import { createContext } from "../shared/contextFactory";
import { getExampleConfig } from "../../config/environments";
import { AtencionAlClientePage } from "../../pageObjectsManagers/spain/atencionAlCliente/atencionAlCliente.page";
import { BonosPage } from "../../pageObjectsManagers/spain/bonos/bonos.page";
import { CinesPage } from "../../pageObjectsManagers/spain/cines/cines.page";
import { CinesaOasizPage } from "../../pageObjectsManagers/spain/cinesaOasiz/cinesaOasiz.page";
import { ExperienciasPage } from "../../pageObjectsManagers/spain/experiencias/experiencias.page";
import { FoodAndBeveragePage } from "../../pageObjectsManagers/spain/foodAndBeverage/foodAndBeverage.page";
import { FooterPage } from "../../pageObjectsManagers/spain/footer/footer.page";
import { HomePagePage } from "../../pageObjectsManagers/spain/homePage/homePage.page";
import { IniciaSesionPage } from "../../pageObjectsManagers/spain/iniciaSesion/iniciaSesion.page";
import { PeliculasPage } from "../../pageObjectsManagers/spain/peliculas/peliculas.page";
import { ProgramasPage } from "../../pageObjectsManagers/spain/programas/programas.page";
import { PromocionesPage } from "../../pageObjectsManagers/spain/promociones/promociones.page";
import { RegistratePage } from "../../pageObjectsManagers/spain/registrate/registrate.page";

type SpainFixtures = {
  webActions: WebActions;
  atencionAlCliente: AtencionAlClientePage;
  homePage: HomePagePage;
  cines: CinesPage;
  cinesaOasiz: CinesaOasizPage;
  experiencias: ExperienciasPage;
  foodAndBeverage: FoodAndBeveragePage;
  footer: FooterPage;
  bonos: BonosPage;
  iniciaSesion: IniciaSesionPage;
  peliculas: PeliculasPage;
  programas: ProgramasPage;
  promociones: PromocionesPage;
  registrate: RegistratePage;
};

export const test = base.extend<SpainFixtures>({
  context: async ({ browser }, use) => {
    const config = getExampleConfig(process.env.TEST_ENV || "preprodSpain");
    const context = await createContext(browser, {
      baseURL: config.baseUrl,
      locale: config.locale ?? "es-ES",
    });
    await use(context);
    await context.close();
  },

  page: async ({ context }, use) => {
    const page = await context.newPage();
    await use(page);
    await page.close();
  },

  webActions: async ({ page }, use) => {
    await use(new WebActions(page));
  },

  atencionAlCliente: async ({ page }, use) => {
    await use(new AtencionAlClientePage(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePagePage(page));
  },

  cines: async ({ page }, use) => {
    await use(new CinesPage(page));
  },

  cinesaOasiz: async ({ page }, use) => {
    await use(new CinesaOasizPage(page));
  },

  experiencias: async ({ page }, use) => {
    await use(new ExperienciasPage(page));
  },

  foodAndBeverage: async ({ page }, use) => {
    await use(new FoodAndBeveragePage(page));
  },

  footer: async ({ page }, use) => {
    await use(new FooterPage(page));
  },

  bonos: async ({ page }, use) => {
    await use(new BonosPage(page));
  },

  iniciaSesion: async ({ page }, use) => {
    await use(new IniciaSesionPage(page));
  },

  peliculas: async ({ page }, use) => {
    await use(new PeliculasPage(page));
  },

  programas: async ({ page }, use) => {
    await use(new ProgramasPage(page));
  },

  promociones: async ({ page }, use) => {
    await use(new PromocionesPage(page));
  },

  registrate: async ({ page }, use) => {
    await use(new RegistratePage(page));
  },
});

export { expect } from "@playwright/test";
