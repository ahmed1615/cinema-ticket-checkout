export interface SummarySelectors {
  pageRoot: string;
  pageTitle: string;
  filmTitle: string;
  cinemaName: string;
  screenName: string;
  showtime: string;
  runtime: string;
  backButton: string;
  ticketsSectionTitle: string;
  ticketDescription: string;
  ticketPrice: string;
  foodItemsSectionTitle: string;
  foodItem: string;
  orderTotals: string;
  totalCost: string;
  bookingFee: string;
  nextButton: string;
}

export const summarySelectors: SummarySelectors = {
  pageRoot: ".order-summary.notification-top",
  pageTitle: ".component-title-container__content",
  filmTitle: ".v-film-title__text",
  cinemaName: ".v-showtime-summary-showtime-detail-item--site .v-description-list-item__description .v-display-text-part",
  screenName: ".v-showtime-summary-showtime-detail-item--screen .v-description-list-item__description .v-display-text-part",
  showtime: ".v-showtime-summary-showtime-detail-item--starts-at .v-description-list-item__description .v-display-text-part",
  runtime: ".v-showtime-summary-showtime-detail-item--runtime .v-description-list-item__description .v-display-text-part",
  backButton: ".go-back__wrapper a.go-back",
  ticketsSectionTitle: ".v-order-cart-showtime-list .v-order-cart-section-divider__title",
  ticketDescription: ".v-order-ticket__description",
  ticketPrice: ".v-order-ticket__price",
  foodItemsSectionTitle: ".v-order-cart-item-list .v-order-cart-section-divider__title",
  foodItem: ".v-order-item",
  orderTotals: ".v-order-totals",
  totalCost: ".v-order-line.v-order-totals__total-cost .v-order-line__price",
  bookingFee: ".v-order-line.v-order-totals__included-booking-fee .v-order-line__price",
  nextButton: ".order-cart-button-wrapper .v-button",
};
