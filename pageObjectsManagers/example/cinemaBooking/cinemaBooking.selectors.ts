export interface CinemaBookingSelectors {
  cineMenu: string;
  oasizCinemaOption: string;
  moviesInput: string;
  theMarvelsOption: string;
  buyTicketsButton: string;
  understoodButton: string;
  hoySelectedDateButton: string;
}

export const cinemaBookingSelectors: CinemaBookingSelectors = {
  cineMenu: 'span:text-is("Cine")',
  oasizCinemaOption: 'span:text-is("Oasiz")',
  moviesInput: 'input[placeholder="Películas"]',
  theMarvelsOption: 'div:has-text("The Marvels")',
  buyTicketsButton: 'span:text-is("Comprar entradas")',
  understoodButton: 'span:text-is("¡Entendido!")',
  hoySelectedDateButton:
    'button.v-date-picker-date__button--selected:has(span:text-is("HOY"))',
};
