import { expect, type Page } from "@playwright/test";
import { allure } from "allure-playwright";
import { signInSelectors } from "../../../../pageObjectsManagers/uk/checkout/signIn/signIn.selectors";
import type { SignInData } from "./signIn.data";

export class SignInAssertions {
  constructor(private readonly page: Page) {}

  async expectSignInPageLoaded(): Promise<void> {
    await allure.step("[ASSERT] Sign in page is loaded", async () => {
      const root = this.page.locator(signInSelectors.pageRoot);
      await expect(root).toBeVisible();
    });
  }

  async expectSignInFormVisible(): Promise<void> {
    await allure.step("[ASSERT] Sign in form is visible", async () => {
      const form = this.page.locator(signInSelectors.signInForm);
      await expect(form).toBeVisible();
    });
  }

  async expectEmailFieldVisible(): Promise<void> {
    await allure.step("[ASSERT] Email field is visible", async () => {
      const email = this.page.locator(signInSelectors.emailInput);
      await expect(email).toBeVisible();
      await expect(email).toBeEnabled();
    });
  }

  async expectPasswordFieldVisible(): Promise<void> {
    await allure.step("[ASSERT] Password field is visible", async () => {
      const password = this.page.locator(signInSelectors.passwordInput);
      await expect(password).toBeVisible();
      await expect(password).toBeEnabled();
    });
  }

  async expectRememberMeVisible(): Promise<void> {
    await allure.step("[ASSERT] Remember me checkbox is visible", async () => {
      const checkbox = this.page.locator(signInSelectors.rememberMeCheckbox);
      await expect(checkbox).toBeVisible();
    });
  }

  async expectSignInButtonVisibleAndEnabled(): Promise<void> {
    await allure.step("[ASSERT] Sign in button is visible and enabled", async () => {
      const button = this.page.locator(signInSelectors.signInButton);
      await expect(button).toBeVisible();
      await expect(button).toBeEnabled();
    });
  }

  async expectForgotPasswordLinkVisible(data: SignInData): Promise<void> {
    await allure.step("[ASSERT] Forgot password link is visible", async () => {
      const link = this.page.locator(signInSelectors.forgotPasswordLink);
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", data.forgotPasswordHref);
    });
  }

  async expectSignUpSectionVisible(): Promise<void> {
    await allure.step("[ASSERT] Sign up section is visible", async () => {
      const heading = this.page.locator(signInSelectors.signUpHeading);
      await expect(heading).toBeVisible();
      await expect(heading).toHaveText("Odeon EXTRAS! Sign up NOW for FREE!");
    });
  }

  async expectGuestCheckoutSectionVisible(data: SignInData): Promise<void> {
    await allure.step("[ASSERT] Guest checkout section is visible", async () => {
      const heading = this.page.locator(signInSelectors.guestCheckoutHeading);
      await expect(heading).toBeVisible();
      await expect(heading).toHaveText(data.guestCheckoutHeading);
    });
  }

  async expectUserCredentialsFilled(
    expectedEmail: string,
    expectedPassword: string
  ): Promise<void> {
    await allure.step("[ASSERT] User credentials are filled", async () => {
      const email = this.page.locator(signInSelectors.emailInput);
      const password = this.page.locator(signInSelectors.passwordInput);
      await expect(email).toHaveValue(expectedEmail);
      await expect(password).toHaveValue(expectedPassword);
    });
  }

  async expectRememberMeChecked(): Promise<void> {
    await allure.step("[ASSERT] Remember me checkbox is checked", async () => {
      const checkbox = this.page.locator(signInSelectors.rememberMeCheckbox);
      await expect(checkbox).toBeChecked();
    });
  }
}
