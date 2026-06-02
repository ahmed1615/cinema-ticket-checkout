export interface SignInData {
  validEmail: string;
  validPassword: string;
  invalidEmail: string;
  invalidPassword: string;
  pageHeading: string;
  signInButtonText: string;
  signUpButtonText: string;
  guestCheckoutHeading: string;
  forgotPasswordHref: string;
}

export function getSignInData(): SignInData {
  return {
    validEmail: "test.user@example.com",
    validPassword: "P@ssw0rd123",
    invalidEmail: "invalid-email",
    invalidPassword: "wrongPassword",
    pageHeading: "Existing Member? Sign In",
    signInButtonText: "Sign in",
    signUpButtonText: "Sign Up",
    guestCheckoutHeading: "Guest Checkout",
    forgotPasswordHref: "/member-services/password-reset/",
  };
}
