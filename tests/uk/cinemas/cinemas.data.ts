export interface CinemasData {
  expectedCinemasUrlPart: string;
  expectedSeatPickerUrlPart: string;
  searchCinemaName: string;
}

export function getCinemasData(): CinemasData {
  return {
    expectedCinemasUrlPart: "/cinemas",
    expectedSeatPickerUrlPart: "/ticketing/seat-picker",
    searchCinemaName: "Arkham",
  };
}
