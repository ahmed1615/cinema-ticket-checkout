export interface SeatsData {
  availableSeats: string[];
  unavailableSeats: string[];
  seatsToSelect: string[];
  multipleSeatsToSelect: string[];
  expectedPrices: { [key: string]: string };
  totalAvailableSeats: number;
  zoomLevel: number;
}

export function getSeatsData(): SeatsData {
  return {
    // Available seats that can be selected (based on the HTML provided)
    availableSeats: [
      "3_8_24",
      "3_9_24",
      "3_9_23",
      "3_9_25",
      "3_8_23",
      "3_8_25",
      "3_10_24",
      "3_7_24",
      "3_10_23",
      "3_10_25",
      "3_7_23",
      "3_7_25",
      "3_11_24",
      "3_6_24",
      "3_6_23",
      "3_6_25",
      "2_5_24",
      "2_5_23",
      "2_5_25",
      "4_12_24",
      "4_12_23",
      "4_12_25",
    ],

    // Seats that are not available
    unavailableSeats: ["1_11_13", "1_11_35", "1_12_13", "1_12_35"],

    // Single seat to select for basic selection test
    seatsToSelect: ["3_8_24"],

    // Multiple seats to select for multi-select test
    multipleSeatsToSelect: ["3_8_24", "3_9_24", "3_10_24"],

    // Expected prices for different seat types
    expectedPrices: {
      "3_8_24": "£12.50",
      "3_9_24": "£12.50",
      "3_6_24": "£10.00",
      "2_5_24": "£15.00",
      "4_12_24": "£12.50",
    },

    // Total available seats in the cinema
    totalAvailableSeats: 350,

    // Default zoom level
    zoomLevel: 10,
  };
}
