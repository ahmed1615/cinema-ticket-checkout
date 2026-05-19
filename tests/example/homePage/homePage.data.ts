/**
 * Home Page Test Data
 *
 * All expected values for home page assertions.
 * Never hardcode expected strings in spec files — keep them here.
 *
 * HOW TO CUSTOMIZE:
 * Replace with expected values for your actual application.
 */

import { getExampleUrls } from "../../../config/urls";

/**
 * Expected content and state for the home page.
 */
export interface HomePageData {
  /** Expected URL to verify navigation */
  url: string;
  /** Substring expected in the hero heading */
  heroHeadingContains: string;
  /** Expected page title */
  pageTitle: string;
  /** Validation text shown when movie/cinema is not selected */
  selectMovieCinemaValidationText: string;
}

/**
 * Get home page test data for the current (or specified) environment.
 *
 * @param env - Optional environment override. Defaults to TEST_ENV or 'production'
 * @returns HomePageData with environment-appropriate expected values
 *
 * @example
 * ```typescript
 * const data = getHomePageData();
 * const stagingData = getHomePageData('staging');
 * ```
 */
export function getHomePageData(env?: string): HomePageData {
  const { home } = getExampleUrls(env);

  return {
    url: home,
    heroHeadingContains: "Playwright",
    pageTitle: "Playwright",
    selectMovieCinemaValidationText: "Selecciona película / cine",
  };
}
