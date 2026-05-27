/**
 * Types for the Food & Beverage page object
 */

export interface FoodAndBeverageItem {
  name: string;
  price: string;
}

export interface FoodAndBeveragePageContent {
  pageTitle: string;
  description: string;
  activeTab: string;
  tabs: string[];
  items: FoodAndBeverageItem[];
}
