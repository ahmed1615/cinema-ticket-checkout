export interface FoodAndBeverageSelectors {
  root: string;
  pageTitle: string;
  description: string;
  allergensLink: string;
  allergensContent: string;
  itemPickerContainer: string;
  tabsList: string;
  tabButton: string;
  productCard: string;
  productName: string;
  productPrice: string;
  productButton: string;
  orderSummary: string;
  subtotalLabel: string;
  subtotalAmount: string;
  totalAmount: string;
}

export const foodAndBeverageSelectors: FoodAndBeverageSelectors = {
  root: ".food-container",
  pageTitle: ".component-title-container__content",
  description: ".food-container__sub-title",
  allergensLink: ".open-dropdown-modal",
  allergensContent: ".modal-banner-content",
  itemPickerContainer: ".item-picker-container",
  tabsList: ".v-tabs__tab-list",
  tabButton: ".v-tab__button",
  productCard: ".v-item-picker-item-button",
  productName: ".v-item-details__name",
  productPrice: ".v-item-details__sellable-price",
  productButton: ".v-item-picker-item-button__button",
  orderSummary: ".v-order-totals",
  subtotalLabel: ".subtotal-title",
  subtotalAmount: ".subtotal-amount",
  totalAmount: ".v-order-line__price",
};
