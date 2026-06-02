export interface SummaryData {
  pagePath: string;
  pageHeading: string;
  backButtonText: string;
  nextButtonText: string;
}

export function getSummaryData(): SummaryData {
  return {
    pagePath: "/checkout/summary/",
    pageHeading: "Order Summary",
    backButtonText: "Back",
    nextButtonText: "Next",
  };
}
