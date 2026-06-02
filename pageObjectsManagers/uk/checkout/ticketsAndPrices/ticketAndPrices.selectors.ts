export interface TicketAndPricesSelectors {
  pageRoot: string;
  pageTitle: string;
  specialCodeSection: string;
  specialCodeInput: string;
  specialCodeAddButton: string;
  ticketsSelectedCounter: string;
  ticketRow: string;
  loyaltyTicketRow: string;
  loyaltySignUpLink: string;
  quantityPlusButton: string;
  quantityMinusButton: string;
  quantityInput: string;
  ticketPrice: string;
  orderTotalsButton: string;
  myLimitlessLink: string;
}

export const ticketAndPricesSelectors: TicketAndPricesSelectors = {
  pageRoot: ".ticket-picker-page",
  pageTitle: "#ticket-picker h1",
  specialCodeSection: ".voucher-form-container",
  specialCodeInput: "#v-ticket-redemption-code-form-field__code-input",
  specialCodeAddButton: ".v-ticket-redemption-code-form .v-form__submit-button",
  ticketsSelectedCounter: ".v-counter__number",
  ticketRow: ".v-ticket-picker-table-row",
  loyaltyTicketRow: ".v-ticket-picker-table-row--loyalty",
  loyaltySignUpLink: ".sign-in-col .v-link.btn-link",
  quantityPlusButton: ".v-number-input__button--plus",
  quantityMinusButton: ".v-number-input__button--minus",
  quantityInput: ".v-number-input__input",
  ticketPrice: ".v-ticket-picker-table-row__price .v-ticket-picker-table-row__current-price",
  orderTotalsButton: ".order-totals-button",
  myLimitlessLink: ".subscription-promo-banner-list a",
};
