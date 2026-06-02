export interface PaymentSelectors {
  pageRoot: string;
  pageTitle: string;
  filmTitle: string;
  cinemaName: string;
  screenName: string;
  showtime: string;
  runtime: string;
  backButton: string;
  orderExpiryCountdown: string;
  paymentForm: string;
  paymentMethods: string;
  payButton: string;
  payButtonLabel: string;
}

export const paymentSelectors: PaymentSelectors = {
  pageRoot: ".order-payment-page.notification-top",
  pageTitle: ".component-title-container__content",
  filmTitle: ".v-film-title__text",
  cinemaName: ".v-showtime-summary-showtime-detail-item--site .v-description-list-item__description .v-display-text-part",
  screenName: ".v-showtime-summary-showtime-detail-item--screen .v-description-list-item__description .v-display-text-part",
  showtime: ".v-showtime-summary-showtime-detail-item--starts-at .v-description-list-item__description .v-display-text-part",
  runtime: ".v-showtime-summary-showtime-detail-item--runtime .v-description-list-item__description .v-display-text-part",
  backButton: ".go-back__wrapper a.go-back",
  orderExpiryCountdown: ".v-order-expiry-countdown__text",
  paymentForm: ".v-order-payment-form",
  paymentMethods: ".braintree-heading, .v-order-payment-form-methods",
  payButton: ".v-order-payment-form-connector__payment-button",
  payButtonLabel: ".v-order-payment-form-connector__payment-button .v-button__label",
};
