import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { cinesSelectors } from "./cines.selectors";

export class CinesPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Cines page is visible", async () => {
      await this.webActions.waitForVisible(cinesSelectors.root, 30000, "cinesPageRoot");
    });
  }

  async getCinesCount(): Promise<number> {
    return await allure.step("[DATA] Get count of cinemas", async () => {
      return await this.webActions.getElementCount(cinesSelectors.cinemaItem);
    });
  }

  async getCinemaNameByIndex(index: number): Promise<string> {
    return await allure.step(`[DATA] Get cinema name at index ${index}`, async () => {
      const selector = `${cinesSelectors.cinemaItem}:nth-child(${index + 1}) ${cinesSelectors.cinemaName}`;
      return await this.webActions.getText(selector);
    });
  }

  async getCinemaLocationByIndex(index: number): Promise<string> {
    return await allure.step(`[DATA] Get cinema location at index ${index}`, async () => {
      const selector = `${cinesSelectors.cinemaItem}:nth-child(${index + 1}) ${cinesSelectors.cinemaLocation}`;
      return await this.webActions.getText(selector);
    });
  }

  async clickCinemaByIndex(index: number): Promise<void> {
    return await allure.step(`[ACT] Click cinema at index ${index}`, async () => {
      const selector = `${cinesSelectors.cinemaItem}:nth-child(${index + 1})`;
      await this.webActions.click(selector);
    });
  }

  async searchCinema(cinemaName: string): Promise<void> {
    return await allure.step(`[ACT] Search for cinema: ${cinemaName}`, async () => {
      await this.webActions.fill(cinesSelectors.searchInput, cinemaName);
    });
  }

  async isCinemaVisible(cinemaName: string): Promise<boolean> {
    return await allure.step(`[WAIT] Check if cinema is visible`, async () => {
      const cinemas = await this.webActions.getElementCount(cinesSelectors.cinemaItem);
      for (let i = 0; i < cinemas; i++) {
        const selector = `${cinesSelectors.cinemaItem}:nth-child(${i + 1}) ${cinesSelectors.cinemaName}`;
        const name = await this.webActions.getText(selector);
        if (name.includes(cinemaName)) {
          return true;
        }
      }
      return false;
    });
  }

  // ===== FILTER MODAL METHODS =====

  async openFilterModal(): Promise<void> {
    return await allure.step("[ACT] Open filter modal", async () => {
      await this.webActions.click(cinesSelectors.filterButton);
      await this.webActions.waitForVisible(cinesSelectors.filterModal, 10000, "filterModalVisible");
    });
  }

  async closeFilterModal(): Promise<void> {
    return await allure.step("[ACT] Close filter modal", async () => {
      await this.webActions.click(cinesSelectors.filterModalCloseButton);
    });
  }

  async isFilterModalVisible(): Promise<boolean> {
    return await allure.step("[WAIT] Check if filter modal is visible", async () => {
      return await this.webActions.isVisible(cinesSelectors.filterModal);
    });
  }

  async selectCityFilter(city: string): Promise<void> {
    return await allure.step(`[ACT] Select city filter: ${city}`, async () => {
      const selector = `${cinesSelectors.cityFilterOption}:has-text("${city}")`;
      await this.webActions.click(selector);
    });
  }

  async selectFeatureFilter(feature: string): Promise<void> {
    return await allure.step(`[ACT] Select feature filter: ${feature}`, async () => {
      const selector = `${cinesSelectors.featureFilterOption}:has-text("${feature}")`;
      await this.webActions.click(selector);
    });
  }

  async toggleAccessibilityFilter(): Promise<void> {
    return await allure.step("[ACT] Toggle accessibility filter", async () => {
      await this.webActions.click(cinesSelectors.accessibilityFilterCheckbox);
    });
  }

  async applyFilters(): Promise<void> {
    return await allure.step("[ACT] Apply filters", async () => {
      await this.webActions.click(cinesSelectors.applyFiltersButton);
    });
  }

  async clearFilters(): Promise<void> {
    return await allure.step("[ACT] Clear all filters", async () => {
      await this.webActions.click(cinesSelectors.clearFiltersButton);
    });
  }

  async getFilterResultsCount(): Promise<number> {
    return await allure.step("[DATA] Get filtered results count", async () => {
      const countText = await this.webActions.getText(cinesSelectors.filterResultsCount);
      return parseInt(countText.replace(/\D/g, ""), 10);
    });
  }

  async filterCinemasByCity(city: string): Promise<void> {
    return await allure.step(`[ACT] Filter cinemas by city: ${city}`, async () => {
      await this.openFilterModal();
      await this.selectCityFilter(city);
      await this.applyFilters();
    });
  }

  async filterCinemasByAccessibility(): Promise<void> {
    return await allure.step("[ACT] Filter cinemas by accessibility", async () => {
      await this.openFilterModal();
      await this.toggleAccessibilityFilter();
      await this.applyFilters();
    });
  }
}
