export interface SeatPickerSelectors {
  mainContainer: string;
  pageWrapper: string;

  // Header / movie info
  movieTitle: string;
  movieBackdrop: string;
  cinemaName: string;
  roomName: string;
  sessionDateTime: string;
  duration: string;
  dboxIndicator: string;
  mobilityMessageButton: string;

  // Navigation
  backButton: string;

  // Stepper
  workflowStepper: string;
  asientosStepIndicator: string;
  registroStepIndicator: string;
  entradasStepIndicator: string;
  barStepIndicator: string;
  resumenStepIndicator: string;
  pagoStepIndicator: string;

  // Titles
  mainHeading: string;

  // Legend / pricing
  pricingCards: string;
  luxeCard: string;
  dboxCard: string;
  legendContainer: string;
  selectedLegend: string;
  unavailableLegend: string;
  wheelchairLegend: string;
  companionLegend: string;
  blockedLegend: string;

  // Seat map
  seatPicker: string;
  seatMapContainer: string;
  seatMapSvg: string;
  screen: string;
  rowLabels: string;

  // Areas
  luxeArea: string;
  dboxArea: string;

  // Seat types
  allSeats: string;
  availableSeats: string;
  unavailableSeats: string;
  selectedSeats: string;
  wheelchairSeats: string;
  companionSeats: string;
  houseSeats: string;

  // Zoom controls
  zoomControls: string;
  zoomInButton: string;
  zoomOutButton: string;
  resetZoomButton: string;

  // Footer / selection
  selectedSeatsContainer: string;
  selectedSeatsText: string;
  continueButton: string;
}

export const seatPickerSelectors: SeatPickerSelectors = {
  mainContainer: ".seat-picker-page",
  pageWrapper: ".page-wrapper",

  // Header / movie info
  movieTitle: ".v-film-title__text",
  movieBackdrop: ".v-showtime-summary__backdrop img",
  cinemaName:
    ".v-showtime-summary-showtime-detail-item--site .v-description-list-item__description",
  roomName:
    ".v-showtime-summary-showtime-detail-item--screen .v-description-list-item__description",
  sessionDateTime:
    ".v-showtime-summary-showtime-detail-item--starts-at .v-description-list-item__description",
  duration:
    ".v-showtime-summary-showtime-detail-item--runtime .v-description-list-item__description",
  dboxIndicator: "img[alt*='D-BOX'], img[title*='D-BOX']",
  mobilityMessageButton: ".v-attribute-legend__view-button",

  // Navigation
  backButton: ".go-back",

  // Stepper
  workflowStepper: ".workflow-progress-stepper",
  asientosStepIndicator: ".workflow-progress-stepper .step:nth-child(1)",
  registroStepIndicator: ".workflow-progress-stepper .step:nth-child(2)",
  entradasStepIndicator: ".workflow-progress-stepper .step:nth-child(3)",
  barStepIndicator: ".workflow-progress-stepper .step:nth-child(4)",
  resumenStepIndicator: ".workflow-progress-stepper .step:nth-child(5)",
  pagoStepIndicator: ".workflow-progress-stepper .step:nth-child(6)",

  // Titles
  mainHeading: "#elige-tus-asientos h1",

  // Legend / pricing
  pricingCards: ".pricing-cards",
  luxeCard: ".pricing-card .pricing-card__label",
  dboxCard: ".pricing-card[style*='#5d3a9b']",

  legendContainer: ".v-seat-picker-legend",

  selectedLegend: ".v-seat-picker-legend-item-seat--selected",

  unavailableLegend: ".v-seat-picker-legend-item-seat--unavailable",

  wheelchairLegend: ".v-seat-picker-legend-item-seat--wheelchair",

  companionLegend: ".v-seat-picker-legend-item-seat--companion",

  blockedLegend: ".v-seat-picker-legend-item-seat--house",

  // Seat map
  seatPicker: ".v-seat-picker",
  seatMapContainer: ".v-seat-picker__map",
  seatMapSvg: ".v-seat-picker-map",
  screen: ".v-seat-picker-screen",
  rowLabels: ".v-seat-picker-row-label",

  // Areas
  luxeArea: ".v-seat-picker-area--category-138-0000000001",

  dboxArea: ".v-seat-picker-area--category-138-0000000002",

  // Seat types
  allSeats: ".v-seat-picker-seat",

  availableSeats: ".v-seat-picker-seat--available",

  unavailableSeats: ".v-seat-picker-seat--unavailable",

  selectedSeats: ".v-seat-picker-seat[aria-pressed='true']",

  wheelchairSeats: ".v-seat-picker-seat--wheelchair",

  companionSeats: ".v-seat-picker-seat--companion",

  houseSeats: ".v-seat-picker-seat--house",

  // Zoom controls
  zoomControls: ".v-zoom-controller-buttons",

  zoomInButton: ".v-zoom-controller-button--type-zoom-in",

  zoomOutButton: ".v-zoom-controller-button--type-zoom-out",

  resetZoomButton: ".v-zoom-controller-button--type-reset-zoom",

  // Footer / selection
  selectedSeatsContainer: ".selected-seats-container",

  selectedSeatsText: ".selected-seats-status-selected",

  continueButton: ".selected-seats-button",
};
