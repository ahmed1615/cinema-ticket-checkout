/**
 * Selectors for the UK Odeon Home Page.
 *
 * Use semantic selectors when possible and prefer Playwright text matching for
 * buttons with stable labels.
 */

export interface HomePageSelectors {
  root: string;
  helloThereHeading: string;
  topFilmsSection: string;
  cinemasNavLink: string;
  bookAFilmSection: string;
  selectCinemaButton: string;
  selectFilmButton: string;
  selectDateButton: string;
  selectTimeButton: string;
  searchButton: string;
  footer: string;
}

export const homePageSelectors: HomePageSelectors = {
  root: '#root.UK',
  helloThereHeading: 'h2:has-text("Hello There")',
  topFilmsSection: 'h2:has-text("Top Films")',
  cinemasNavLink: 'a:has-text("Cinemas")',
  bookAFilmSection: 'div.v-quick-navigator',
  selectCinemaButton: 'button:has-text("Select a cinema")',
  selectFilmButton: 'button:has-text("Select a film")',
  selectDateButton: 'button:has-text("Select a date")',
  selectTimeButton: 'button:has-text("Select a time")',
  searchButton: 'button:has-text("Search")',
  footer: 'footer',
};
