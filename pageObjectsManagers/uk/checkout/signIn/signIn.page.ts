import type { Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { WebActions } from "../../../../core/webactions/webActions";
import { signInSelectors } from "./signIn.selectors";

export class SignInPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async waitForSignInPageToLoad(): Promise<void> {
    await allure.step("[WAIT] Wait for sign in page to load", async () => {
      await this.webActions.waitForVisible(
        signInSelectors.pageRoot,
        20000,
        "signInPageRoot"
      );
    });
  }

  async fillEmail(email: string): Promise<void> {
    await allure.step("[ACT] Fill email address", async () => {
      await this.webActions.waitForVisible(
        signInSelectors.emailInput,
        10000,
        "emailInput"
      );
      await this.webActions.fill(signInSelectors.emailInput, email, "emailInput");
    });
  }

  async fillPassword(password: string): Promise<void> {
    await allure.step("[ACT] Fill password", async () => {
      await this.webActions.waitForVisible(
        signInSelectors.passwordInput,
        10000,
        "passwordInput"
      );
      await this.webActions.fill(
        signInSelectors.passwordInput,
        password,
        "passwordInput"
      );
    });
  }

  async toggleRememberMe(): Promise<void> {
    await allure.step("[ACT] Toggle remember me checkbox", async () => {
      await this.webActions.waitForVisible(
        signInSelectors.rememberMeCheckbox,
        10000,
        "rememberMeCheckbox"
      );
      await this.webActions.click(
        signInSelectors.rememberMeCheckbox,
        "rememberMeCheckbox"
      );
    });
  }

  async clickSignIn(): Promise<void> {
    await allure.step("[ACT] Click sign in button", async () => {
      await this.webActions.waitForVisible(
        signInSelectors.signInButton,
        10000,
        "signInButton"
      );
      await this.webActions.click(signInSelectors.signInButton, "signInButton");
    });
  }

  async clickForgotPassword(): Promise<void> {
    await allure.step("[ACT] Click forgot password link", async () => {
      await this.webActions.waitForVisible(
        signInSelectors.forgotPasswordLink,
        10000,
        "forgotPasswordLink"
      );
      await this.webActions.click(
        signInSelectors.forgotPasswordLink,
        "forgotPasswordLink"
      );
    });
  }

  async clickSignUp(): Promise<void> {
    await allure.step("[ACT] Click sign up button", async () => {
      await this.webActions.waitForVisible(
        signInSelectors.signUpButton,
        10000,
        "signUpButton"
      );
      await this.webActions.click(signInSelectors.signUpButton, "signUpButton");
    });
  }

  async clickContinueAsGuest(): Promise<void> {
    await allure.step("[ACT] Click continue as guest button", async () => {
      await this.webActions.waitForVisible(
        signInSelectors.guestCheckoutButton,
        10000,
        "guestCheckoutButton"
      );
      await this.webActions.click(
        signInSelectors.guestCheckoutButton,
        "guestCheckoutButton"
      );
    });
  }

  async getEmailValue(): Promise<string> {
    return await this.webActions.page
      .locator(signInSelectors.emailInput)
      .inputValue();
  }

  async getPasswordValue(): Promise<string> {
    return await this.webActions.page
      .locator(signInSelectors.passwordInput)
      .inputValue();
  }

  async isRememberMeChecked(): Promise<boolean> {
    return await this.webActions.page
      .locator(signInSelectors.rememberMeCheckbox)
      .isChecked();
  }
}
