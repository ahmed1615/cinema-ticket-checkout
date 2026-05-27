/**
 * Promotions Page Test Data
 *
 * All expected values for promotions page assertions.
 * Never hardcode expected strings in spec files — keep them here.
 */

import { getExampleUrls } from "../../../config/urls";

/**
 * Expected content and state for the promotions page.
 */
export interface PromotionsPageData {
  /** Expected promotions page URL */
  url: string;

  /** Minimum number of offers expected to be displayed */
  minOffersExpected: number;

  /** Filter option labels */
  filterLabels: {
    all: string;
    offers: string;
    competitions: string;
  };

  /** Whether hero image should be visible */
  hasHeroImage: boolean;

  /** Whether filters section should be present */
  hasFilters: boolean;

  /** Expected number of filter options */
  expectedFilterCount: number;

  /** Valid date formats accepted for offer expiry dates */
  expiryDateFormats: RegExp[];
}

/**
 * Get promotions page test data for the current environment.
 *
 * @param env - Optional environment override
 * @returns PromotionsPageData
 *
 */
export function getPromotionsPageData(env?: string): PromotionsPageData {
  const { home } = getExampleUrls(env);

  return {
    url: new URL("promociones", home).toString(),

    minOffersExpected: 1,

    filterLabels: {
      all: "Todas",
      offers: "Ofertas",
      competitions: "Sorteos y regalos",
    },

    hasHeroImage: true,

    hasFilters: true,

    expectedFilterCount: 3,

    expiryDateFormats: [
      /\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/,
      /\b\d{1,2}-\d{1,2}-\d{2,4}\b/,
      /\b\d{1,2}\s+de\s+[a-zA-Z]+\s+de\s+\d{4}\b/i,
    ],
  };
}
