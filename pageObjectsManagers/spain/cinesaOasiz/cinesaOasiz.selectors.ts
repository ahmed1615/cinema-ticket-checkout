export interface CinesaOasizSelectors {
  // Root containers
  root: string;
  pageWrapper: string;

  // Cinema selector dropdown
  cinemaSelector: string;
  cinemaSelectorButton: string;
  cinemaSelectorDropdownList: string;
  cinemaSelectorListItem: string;
  cinemaSelectorSelectedOption: string;

  // Cinema details
  cinemaTitle: string;
  cinemaDetails: string;
  addressContainer: string;
  cinemaAddressLine: string;

  // Carousel & Hero section
  heroCarousel: string;
  heroSlide: string;
  heroSlideActive: string;
  carouselButton: string;
  carouselButtonPrev: string;
  carouselButtonNext: string;
  carouselPagination: string;
  carouselPaginationBullet: string;

  // Filter section
  filterContainer: string;
  filterButton: string;
  filterIcon: string;
  filterModalContainer: string;
  filterModal: string;
  filterModalVisible: string;

  // Showtime picker
  showtimePickerContainer: string;
  showtimePickerFilmList: string;
  showtimePickerFilmItem: string;
  showtimePickerFilmTitle: string;
  showtimePickerFilmImage: string;

  // Showtime buttons and sessions
  showtimeButton: string;
  showtimeSessions: string;
  showtimeSession: string;
  showtimeHour: string;
  showtimeFormat: string;

  // Film categories
  filmItemLuxe: string;
  filmItemIsense: string;
  filmItemDbox: string;
  filmItemVose: string;

  // Promo banner
  promoBanner: string;
  promoBannerTitle: string;
  promoBannerContent: string;
  promoBannerLink: string;

  // Navigation
  headerWrapper: string;
  headerNav: string;
  headerSignIn: string;
  headerSignUp: string;
  sitePickerButton: string;
  searchInput: string;

  // Filter modal specific
  filterModalButton: string;
  filterModalTitle: string;
  filterModalCloseButton: string;

  // Result indicators
  resultCount: string;
  noResultsMessage: string;

  // Loading states
  loadingArea: string;
  skeleton: string;
}

export const cinesaOasizSelectors: CinesaOasizSelectors = {
  // Root containers
  root: ".page-wrapper",
  pageWrapper: ".page-wrapper",

  // Cinema selector dropdown
  cinemaSelector: ".cinema-selector-container",
  cinemaSelectorButton: ".cinema-selector-dropdown .v-dropdown-button",
  cinemaSelectorDropdownList: ".v-dropdown-list",
  cinemaSelectorListItem: ".v-dropdown-list-item",
  cinemaSelectorSelectedOption: ".v-dropdown-list-item--selected",

  // Cinema details
  cinemaTitle: ".cinema-title",
  cinemaDetails: ".cinema-details",
  addressContainer: ".address-container",
  cinemaAddressLine: ".address-container div",

  // Carousel & Hero section
  heroCarousel: ".header-carousel",
  heroSlide: ".swiper-slide",
  heroSlideActive: ".swiper-slide-active",
  carouselButton: ".header-carousel-controls .rhombus-button",
  carouselButtonPrev: ".header-carousel-controls .rhombus-button:first-child",
  carouselButtonNext: ".header-carousel-controls .rhombus-button:last-child",
  carouselPagination: ".swiper-pagination",
  carouselPaginationBullet: ".swiper-pagination-bullet",

  // Filter section
  filterContainer: ".omniFilter-container",
  filterButton: ".v-composite-filter-modal__button",
  filterIcon: ".v-icon--icon-filter",
  filterModalContainer: ".v-composite-filter-modal",
  filterModal: ".v-composite-filter-modal",
  filterModalVisible: ".v-composite-filter-modal:not(.hidden)",

  // Showtime picker
  showtimePickerContainer: ".cinema-details-showtime-picker",
  showtimePickerFilmList: ".v-showtime-picker-film-list",
  showtimePickerFilmItem: ".v-showtime-picker-film-list__item",
  showtimePickerFilmTitle: ".v-showtime-picker-film-list__item .film-title",
  showtimePickerFilmImage: ".v-showtime-picker-film-list__item img",

  // Showtime buttons and sessions
  showtimeButton: ".v-showtime-button",
  showtimeSessions: ".v-showtime-sessions",
  showtimeSession: ".v-showtime-session",
  showtimeHour: ".v-showtime-hour",
  showtimeFormat: ".v-showtime-format",

  // Film categories
  filmItemLuxe: "[data-experience='LUXE']",
  filmItemIsense: "[data-experience='ISENSE']",
  filmItemDbox: "[data-experience='DBOX']",
  filmItemVose: "[data-experience='VOSE']",

  // Promo banner
  promoBanner: ".promo-banner",
  promoBannerTitle: ".promo-banner--content-title",
  promoBannerContent: ".promo-banner--content-text",
  promoBannerLink: ".promo-banner--content-link",

  // Navigation
  headerWrapper: ".header-wrapper",
  headerNav: ".header-nav",
  headerSignIn: ".header-sign-in",
  headerSignUp: ".header-sign-up",
  sitePickerButton: ".site-picker__button",
  searchInput: ".header-search input.auto-complete",

  // Filter modal specific
  filterModalButton: ".v-composite-filter-modal__button",
  filterModalTitle: ".v-composite-filter-modal__title",
  filterModalCloseButton: ".v-composite-filter-modal__close",

  // Result indicators
  resultCount: ".result-count",
  noResultsMessage: ".no-results-message",

  // Loading states
  loadingArea: ".loading-area",
  skeleton: ".skeleton-loader",
};
