export interface CinemasSelectors {
  pageRoot: string;
  pageHeading: string;
  searchWrapper: string;
  searchInput: string;
  cinemaListElement: string;
  showtimeDetailWrapper: string;
}

export const cinemasSelectors: CinemasSelectors = {
  pageRoot: "#root",
  pageHeading: 'h2:has-text("Hello There")',
  searchWrapper: ".v-input-wrapper",
  searchInput: ".v-input-wrapper input",
  cinemaListElement: ".cinema-list-element",
  showtimeDetailWrapper: ".v-showtime-button__detail-wrapper",
};
