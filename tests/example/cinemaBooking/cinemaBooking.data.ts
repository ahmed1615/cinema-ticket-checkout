import { getExampleUrls } from "../../../config/urls";

export interface CinemaBookingData {
  url: string;
  selectedDateClassToken: string;
}

export function getCinemaBookingData(env?: string): CinemaBookingData {
  const { home } = getExampleUrls(env);

  return {
    url: home,
    selectedDateClassToken: "v-date-picker-date__button--selected",
  };
}
