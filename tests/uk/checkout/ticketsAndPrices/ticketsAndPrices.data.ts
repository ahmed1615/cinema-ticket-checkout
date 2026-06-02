export interface TicketsAndPricesData {
  pageHeading: string;
  specialCodePlaceholder: string;
  signUpFreeText: string;
  orderButtonInitialText: string;
  defaultTicketName: string;
  defaultTicketPrice: string;
  myLimitlessLinkText: string;
}

export function getTicketsAndPricesData(): TicketsAndPricesData {
  return {
    pageHeading: "Ticket Picker",
    specialCodePlaceholder: "Your code",
    signUpFreeText: "Sign up for free!",
    orderButtonInitialText: "0/1 tickets selected",
    defaultTicketName: "Adult CP",
    defaultTicketPrice: "£10.50",
    myLimitlessLinkText: "Sign Up today",
  };
}
