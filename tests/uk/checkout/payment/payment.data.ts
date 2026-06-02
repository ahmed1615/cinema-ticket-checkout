export interface PaymentData {
  pagePath: string;
  pageHeading: string;
  backButtonText: string;
  payButtonText: string;
}

export function getPaymentData(): PaymentData {
  return {
    pagePath: "/checkout/payment/",
    pageHeading: "Order Payment",
    backButtonText: "Back",
    payButtonText: "Pay now",
  };
}
