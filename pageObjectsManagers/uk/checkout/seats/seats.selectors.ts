export interface SeatsSelectors {
  seatPickerContainer: string;
  seatPickerMap: string;
  seatPickerLegend: string;
  pricingCards: string;
  legendKey: string;
  zoomController: string;
  zoomInButton: string;
  zoomOutButton: string;
  seatButton: string;
  selectedSeatsStatus: string;
  selectedSeatsCount: string;
  proceedButton: string;
  backButton: string;
}

export const seatsSelectors: SeatsSelectors = {
  seatPickerContainer: '.seat-picker-container',
  seatPickerMap: '.v-seat-picker__map',
  seatPickerLegend: '.v-seat-picker__legend',
  pricingCards: '.pricing-cards',
  legendKey: '.legend-key',
  zoomController: '.v-zoom-controller',
  zoomInButton: '[aria-label="Zoom in"]',
  zoomOutButton: '[aria-label="Zoom out"]',
  seatButton: 'a[role="button"][aria-label]',
  selectedSeatsStatus: '.selected-seats-status',
  selectedSeatsCount: '.selected-seats-status-selected',
  proceedButton: '.selected-seats-button',
  backButton: '.go-back',
};
