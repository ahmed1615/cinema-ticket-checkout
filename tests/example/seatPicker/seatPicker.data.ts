/**
 * Seat Picker Page Test Data
 *
 * All expected values for seat picker assertions.
 * Never hardcode expected strings in spec files — keep them here.
 */

import { getExampleUrls } from "../../../config/urls";

/**
 * Expected content and state for the seat picker page.
 */
export interface SeatPickerData {
  /** Expected seat picker URL */
  url: string;

  /** Expected page title */
  pageTitle: string;

  /** Main heading text */
  mainHeading: string;

  /** Expected movie title */
  movieTitle: string;

  /** Expected cinema name */
  cinemaName: string;

  /** Expected room name */
  roomName: string;

  /** Expected session date */
  sessionDateTime: string;

  /** Expected movie duration */
  duration: string;

  /** Default selected seats message */
  selectedSeatsText: string;

  /** Whether D-BOX should exist */
  hasDBox: boolean;

  /** Whether Luxe area should exist */
  hasLuxe: boolean;

  /** Whether wheelchair seats should exist */
  hasWheelchairSeats: boolean;

  /** Whether companion seats should exist */
  hasCompanionSeats: boolean;
}

/**
 * Get seat picker test data for the current environment.
 *
 * @param env - Optional environment override
 * @returns SeatPickerData
 *
 * @example
 * ```typescript
 * const data = getSeatPickerData();
 * ```
 */
export function getSeatPickerData(env?: string): SeatPickerData {
  const { home } = getExampleUrls(env);

  return {
    url: home,

    pageTitle: "Butacas",

    mainHeading: "Elige tus asientos",

    movieTitle: "The Marvels",

    cinemaName: "Oasiz",

    roomName: "Sala 4 D-BOX",

    sessionDateTime: "20 may",

    duration: "1h 44m",

    selectedSeatsText: "Selecciona tus asientos",

    hasDBox: true,

    hasLuxe: true,

    hasWheelchairSeats: true,

    hasCompanionSeats: true,
  };
}