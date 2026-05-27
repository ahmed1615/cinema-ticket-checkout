/**
 * Footer test data for the example platform.
 * Replace values with actual expectations for your application.
 */

export interface FooterData {
  expectedCopyrightText: string;
  privacyPolicyUrl: string;
  termsAndConditionsUrl: string;
}

export const getFooterData = (): FooterData => ({
  expectedCopyrightText: "© 2026 Playwright Agentic Framework",
  privacyPolicyUrl: "/privacy-policy",
  termsAndConditionsUrl: "/terms-and-conditions",
});
