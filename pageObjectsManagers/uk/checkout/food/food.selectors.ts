export interface FoodSelectors {
  pageRoot: string;
  pageTitle: string;
  pageDescription: string;
  itemPickerContainer: string;
  tabButton: string;
  productCard: string;
  productName: string;
  productPrice: string;
  productButton: string;
  allergensLink: string;
  allergensContent: string;
  orderSummary: string;
  subtotalAmount: string;
  totalAmount: string;
}

export const foodSelectors: FoodSelectors = {
  pageRoot: ".food-container",
  pageTitle: ".component-title-container__content",
  pageDescription: ".food-container__sub-title",
  itemPickerContainer: ".item-picker-container",
  tabButton: ".v-tab__button",
  productCard: ".v-item-picker-item-button",
  productName: ".v-item-details__name",
  productPrice: ".v-item-details__sellable-price",
  productButton: ".v-item-picker-item-button__button",
  allergensLink: ".open-dropdown-modal",
  allergensContent: ".modal-banner-content",
  orderSummary: ".v-order-totals",
  subtotalAmount: ".subtotal-amount",
  totalAmount: ".v-order-line__price",
};
