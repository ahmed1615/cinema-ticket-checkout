// Assertions for UK Home Page

import { expect } from '@playwright/test';
import { HomePagePage } from '../../../pageObjectsManagers/uk/homePage/homePage.page';

export class HomePageAssertions {
  constructor(private readonly homePage: HomePagePage) {}

  async expectAuthenticatedHomePage(): Promise<void> {
    expect(await this.homePage.isHelloThereHeadingVisible()).toBe(true);
    expect(await this.homePage.isTopFilmsSectionVisible()).toBe(true);
    expect(await this.homePage.isBookAFilmSectionVisible()).toBe(true);
  }

  async expectBookingFlowButtons(): Promise<void> {
    expect(await this.homePage.isSelectCinemaButtonVisible()).toBe(true);
    expect(await this.homePage.isSelectFilmButtonVisible()).toBe(true);
    expect(await this.homePage.isSelectDateButtonVisible()).toBe(true);
    expect(await this.homePage.isSelectTimeButtonVisible()).toBe(true);
    expect(await this.homePage.isSearchButtonVisible()).toBe(true);
  }

  async expectFooterVisible(): Promise<void> {
    expect(await this.homePage.isFooterVisible()).toBe(true);
  }
}