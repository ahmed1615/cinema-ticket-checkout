export interface SignInSelectors {
  pageRoot: string;
  signInForm: string;
  emailInput: string;
  passwordInput: string;
  rememberMeCheckbox: string;
  signInButton: string;
  forgotPasswordLink: string;
  signUpButton: string;
  guestCheckoutButton: string;
  existingMemberHeading: string;
  signUpHeading: string;
  guestCheckoutHeading: string;
}

export const signInSelectors: SignInSelectors = {
  pageRoot: ".ticketing-login.notification-top",
  signInForm: ".v-member-sign-in-form",
  emailInput: "#v-member-sign-in-form-field__email-input",
  passwordInput: "#v-member-sign-in-form-field__password-input",
  rememberMeCheckbox: "#v-member-sign-in-form-field__remember-input",
  signInButton: ".v-form__submit-button",
  forgotPasswordLink: ".forgot-password a",
  signUpButton: ".sign-up-section button",
  guestCheckoutButton: ".guest-checkout button",
  existingMemberHeading: "#existing-member-sign-in h1",
  signUpHeading: "#odeon-extras-sign-up-now-for-free h2",
  guestCheckoutHeading: "#guest-checkout h2",
};
