export interface FoodData {
  pagePath: string;
  defaultProductIndex: number;
}

export function getFoodData(): FoodData {
  return {
    pagePath: "/checkout/food/",
    defaultProductIndex: 0,
  };
}
