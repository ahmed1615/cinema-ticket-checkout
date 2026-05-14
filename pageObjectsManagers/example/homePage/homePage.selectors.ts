/**
 * Selectors for the Playwright.dev Home Page.
 *
 * STRATEGY:
 * - Prefer data-testid attributes when available
 * - Fall back to semantic HTML (role, ARIA labels)
 * - Avoid brittle selectors (CSS classes, XPath, position-based)
 *
 * HOW TO CUSTOMIZE:
 * Replace these with selectors for your actual application.
 */

export interface HomePageSelectors {
  /** Main navigation bar container */
  navbar: string;
  /** "Get started" hero CTA button */
  heroGetStartedButton: string;
  /** Main hero heading (h1) */
  heroHeading: string;
  /** Search input */
  searchInput: string;
  /** GitHub star button / link in navbar */
  githubLink: string;
  /** Version badge (e.g. "v1.x") */
  versionBadge: string;
  /** Footer container */
  footer: string;
}

export const homePageSelectors: HomePageSelectors = {
  navbar: ".navbar",
  heroGetStartedButton: "a.getStarted_Sjon",
  heroHeading: "h1",
  searchInput: ".DocSearch-Button",
  githubLink: 'a[href*="github.com/microsoft/playwright"]',
  versionBadge: '.navbar__item[href*="/versions"]',
  footer: "footer",
};
