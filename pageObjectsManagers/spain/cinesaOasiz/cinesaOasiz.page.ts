import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../core/webactions/webActions";
import { cinesaOasizSelectors } from "./cinesaOasiz.selectors";
import type { ShowtimeSession, CinemaInfo, FilterOptions } from "./cinesaOasiz.types";

export class CinesaOasizPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForLoaded(): Promise<void> {
    await allure.step("[WAIT] Cinesa Oasiz page is visible", async () => {
      await this.webActions.waitForVisible(cinesaOasizSelectors.root, 30000, "cinesaOasizPageRoot");
    });
  }

  // ===== CINEMA SELECTOR METHODS =====

  async openCinemaSelector(): Promise<void> {
    await allure.step("[ACT] Open cinema selector dropdown", async () => {
      await this.webActions.click(cinesaOasizSelectors.cinemaSelectorButton);
      await this.webActions.waitForVisible(cinesaOasizSelectors.cinemaSelectorDropdownList, 10000, "dropdownVisible");
    });
  }

  async closeCinemaSelector(): Promise<void> {
    await allure.step("[ACT] Close cinema selector dropdown", async () => {
      await this.webActions.press("Escape");
    });
  }

  async selectCinemaFromDropdown(cinemaName: string): Promise<void> {
    await allure.step(`[ACT] Select cinema from dropdown: ${cinemaName}`, async () => {
      const cinemaSelector = `${cinesaOasizSelectors.cinemaSelectorListItem}:has-text("${cinemaName}")`;
      await this.webActions.click(cinemaSelector);
      await this.webActions.waitForVisible(cinesaOasizSelectors.root, 5000, "pageUpdated");
    });
  }

  async getCurrentSelectedCinema(): Promise<string> {
    return await allure.step("[DATA] Get currently selected cinema", async () => {
      return await this.webActions.getText(cinesaOasizSelectors.cinemaSelectorButton);
    });
  }

  async getAvailableCinemasList(): Promise<string[]> {
    return await allure.step("[DATA] Get list of available cinemas", async () => {
      const count = await this.webActions.getElementCount(cinesaOasizSelectors.cinemaSelectorListItem);
      const cinemas: string[] = [];
      for (let i = 0; i < count; i++) {
        const selector = `${cinesaOasizSelectors.cinemaSelectorListItem}:nth-child(${i + 1})`;
        const text = await this.webActions.getText(selector);
        cinemas.push(text.trim());
      }
      return cinemas;
    });
  }

  // ===== CINEMA DETAILS METHODS =====

  async getCinemaTitle(): Promise<string> {
    return await allure.step("[DATA] Get cinema title", async () => {
      return await this.webActions.getText(cinesaOasizSelectors.cinemaTitle);
    });
  }

  async getCinemaDetails(): Promise<CinemaInfo> {
    return await allure.step("[DATA] Get cinema details", async () => {
      const name = await this.webActions.getText(cinesaOasizSelectors.cinemaTitle);
      const addressLines = await this.webActions.getElements(cinesaOasizSelectors.cinemaAddressLine);
      let fullAddress = "";
      for (const line of addressLines) {
        fullAddress += (await this.webActions.getText(line)) + " ";
      }
      return {
        name: name.trim(),
        address: fullAddress.trim(),
        features: [],
      };
    });
  }

  // ===== CAROUSEL/HERO METHODS =====

  async getHeroSlideTitle(): Promise<string> {
    return await allure.step("[DATA] Get hero slide title", async () => {
      return await this.webActions.getText(`${cinesaOasizSelectors.heroSlideActive} .slide-title`);
    });
  }

  async clickNextCarouselButton(): Promise<void> {
    await allure.step("[ACT] Click carousel next button", async () => {
      await this.webActions.click(cinesaOasizSelectors.carouselButtonNext);
      await this.webActions.waitForVisible(cinesaOasizSelectors.root, 3000, "slideTransition");
    });
  }

  async clickPrevCarouselButton(): Promise<void> {
    await allure.step("[ACT] Click carousel previous button", async () => {
      await this.webActions.click(cinesaOasizSelectors.carouselButtonPrev);
      await this.webActions.waitForVisible(cinesaOasizSelectors.root, 3000, "slideTransition");
    });
  }

  async clickCarouselPaginationBullet(index: number): Promise<void> {
    await allure.step(`[ACT] Click carousel pagination bullet at index ${index}`, async () => {
      const selector = `${cinesaOasizSelectors.carouselPaginationBullet}:nth-child(${index + 1})`;
      await this.webActions.click(selector);
      await this.webActions.waitForVisible(cinesaOasizSelectors.root, 3000, "slideTransition");
    });
  }

  async getCarouselSlideCount(): Promise<number> {
    return await allure.step("[DATA] Get carousel slide count", async () => {
      return await this.webActions.getElementCount(cinesaOasizSelectors.heroSlide);
    });
  }

  async isCarouselSlideActive(index: number): Promise<boolean> {
    return await allure.step(`[WAIT] Check if slide at index ${index} is active`, async () => {
      const selector = `${cinesaOasizSelectors.heroSlide}:nth-child(${index + 1}).swiper-slide-active`;
      return await this.webActions.isVisible(selector);
    });
  }

  // ===== FILTER METHODS =====

  async openFilterModal(): Promise<void> {
    await allure.step("[ACT] Open filter modal", async () => {
      await this.webActions.click(cinesaOasizSelectors.filterButton);
      await this.webActions.waitForVisible(cinesaOasizSelectors.filterModalVisible, 10000, "filterModalVisible");
    });
  }

  async closeFilterModal(): Promise<void> {
    await allure.step("[ACT] Close filter modal", async () => {
      await this.webActions.press("Escape");
    });
  }

  async isFilterModalVisible(): Promise<boolean> {
    return await allure.step("[WAIT] Check if filter modal is visible", async () => {
      return await this.webActions.isVisible(cinesaOasizSelectors.filterModalVisible);
    });
  }

  async applyFilters(filters: FilterOptions): Promise<void> {
    await allure.step(`[ACT] Apply filters: ${JSON.stringify(filters)}`, async () => {
      await this.openFilterModal();
      if (filters.experience) {
        const experienceSelector = `${cinesaOasizSelectors.filterModalContainer} [data-filter="${filters.experience}"]`;
        await this.webActions.click(experienceSelector);
      }
      if (filters.accessibility) {
        const accessibilityCheckbox = `${cinesaOasizSelectors.filterModalContainer} input[type="checkbox"][data-filter="accessibility"]`;
        await this.webActions.click(accessibilityCheckbox);
      }
      // Apply button would be clicked here
      const applyButton = `${cinesaOasizSelectors.filterModalContainer} button:has-text("Aplicar")`;
      await this.webActions.click(applyButton);
    });
  }

  // ===== SHOWTIME PICKER METHODS =====

  async getFilmsCount(): Promise<number> {
    return await allure.step("[DATA] Get count of available films", async () => {
      return await this.webActions.getElementCount(cinesaOasizSelectors.showtimePickerFilmItem);
    });
  }

  async getFilmTitleByIndex(index: number): Promise<string> {
    return await allure.step(`[DATA] Get film title at index ${index}`, async () => {
      const selector = `${cinesaOasizSelectors.showtimePickerFilmItem}:nth-child(${index + 1}) .film-title`;
      return await this.webActions.getText(selector);
    });
  }

  async getAllFilmTitles(): Promise<string[]> {
    return await allure.step("[DATA] Get all film titles", async () => {
      const count = await this.getFilmsCount();
      const titles: string[] = [];
      for (let i = 0; i < count; i++) {
        const title = await this.getFilmTitleByIndex(i);
        titles.push(title.trim());
      }
      return titles;
    });
  }

  async getShowtimesForFilmByIndex(index: number): Promise<ShowtimeSession[]> {
    return await allure.step(`[DATA] Get showtimes for film at index ${index}`, async () => {
      const filmSelector = `${cinesaOasizSelectors.showtimePickerFilmItem}:nth-child(${index + 1})`;
      const showtimeButtonsCount = await this.webActions.getElementCount(`${filmSelector} ${cinesaOasizSelectors.showtimeButton}`);
      const showtimes: ShowtimeSession[] = [];

      for (let i = 0; i < showtimeButtonsCount; i++) {
        const btSelector = `${filmSelector} ${cinesaOasizSelectors.showtimeButton}:nth-child(${i + 1})`;
        const time = await this.webActions.getText(btSelector);
        showtimes.push({
          time: time.trim(),
          format: "2D",
          available: true,
          experiences: [],
        });
      }
      return showtimes;
    });
  }

  async clickShowtimeButton(filmIndex: number, showtimeIndex: number): Promise<void> {
    await allure.step(`[ACT] Click showtime button for film ${filmIndex}, showtime ${showtimeIndex}`, async () => {
      const selector = `${cinesaOasizSelectors.showtimePickerFilmItem}:nth-child(${filmIndex + 1}) ${cinesaOasizSelectors.showtimeButton}:nth-child(${showtimeIndex + 1})`;
      await this.webActions.click(selector);
    });
  }

  async hasExperience(filmIndex: number, experience: "LUXE" | "ISENSE" | "DBOX" | "VOSE"): Promise<boolean> {
    return await allure.step(`[WAIT] Check if film has ${experience} experience`, async () => {
      const filmSelector = `${cinesaOasizSelectors.showtimePickerFilmItem}:nth-child(${filmIndex + 1})`;
      const experienceSelector = `${filmSelector} [data-experience="${experience}"]`;
      return await this.webActions.isVisible(experienceSelector);
    });
  }

  async filterFilmsByExperience(experience: "LUXE" | "ISENSE" | "DBOX" | "VOSE"): Promise<number> {
    return await allure.step(`[DATA] Count films with ${experience} experience`, async () => {
      const selector = `${cinesaOasizSelectors.showtimePickerFilmItem}:has([data-experience="${experience}"])`;
      return await this.webActions.getElementCount(selector);
    });
  }

  // ===== PROMO BANNER METHODS =====

  async isPromoBannerVisible(): Promise<boolean> {
    return await allure.step("[WAIT] Check if promo banner is visible", async () => {
      return await this.webActions.isVisible(cinesaOasizSelectors.promoBanner);
    });
  }

  async getPromoBannerTitle(): Promise<string> {
    return await allure.step("[DATA] Get promo banner title", async () => {
      return await this.webActions.getText(cinesaOasizSelectors.promoBannerTitle);
    });
  }

  async clickPromoBannerLink(): Promise<void> {
    await allure.step("[ACT] Click promo banner link", async () => {
      await this.webActions.click(cinesaOasizSelectors.promoBannerLink);
    });
  }

  // ===== NAVIGATION METHODS =====

  async clickHeaderSignIn(): Promise<void> {
    await allure.step("[ACT] Click header sign in button", async () => {
      await this.webActions.click(cinesaOasizSelectors.headerSignIn);
    });
  }

  async clickHeaderSignUp(): Promise<void> {
    await allure.step("[ACT] Click header sign up button", async () => {
      await this.webActions.click(cinesaOasizSelectors.headerSignUp);
    });
  }

  async searchInSearchBox(searchTerm: string): Promise<void> {
    await allure.step(`[ACT] Search for: ${searchTerm}`, async () => {
      await this.webActions.fill(cinesaOasizSelectors.searchInput, searchTerm);
    });
  }

  async clearSearchBox(): Promise<void> {
    await allure.step("[ACT] Clear search box", async () => {
      const searchInput = await this.webActions.getElements(cinesaOasizSelectors.searchInput);
      if (searchInput.length > 0) {
        await this.webActions.clear(cinesaOasizSelectors.searchInput);
      }
    });
  }

  async openSitePicker(): Promise<void> {
    await allure.step("[ACT] Open site picker", async () => {
      await this.webActions.click(cinesaOasizSelectors.sitePickerButton);
    });
  }

  // ===== GENERAL METHODS =====

  async scrollToShowtimePicker(): Promise<void> {
    await allure.step("[ACT] Scroll to showtime picker", async () => {
      await this.webActions.scrollIntoView(cinesaOasizSelectors.showtimePickerContainer);
    });
  }

  async scrollToCarousel(): Promise<void> {
    await allure.step("[ACT] Scroll to carousel", async () => {
      await this.webActions.scrollIntoView(cinesaOasizSelectors.heroCarousel);
    });
  }

  async scrollToTop(): Promise<void> {
    await allure.step("[ACT] Scroll to top", async () => {
      await this.webActions.evaluate(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  async waitForFilmsToLoad(): Promise<void> {
    await allure.step("[WAIT] Wait for films to load", async () => {
      await this.webActions.waitForVisible(cinesaOasizSelectors.showtimePickerFilmItem, 10000, "filmsLoaded");
    });
  }

  async getPageTitle(): Promise<string> {
    return await allure.step("[DATA] Get page title", async () => {
      return await this.webActions.getPageTitle();
    });
  }

  async getPageUrl(): Promise<string> {
    return await allure.step("[DATA] Get page URL", async () => {
      return await this.webActions.getPageUrl();
    });
  }
}
