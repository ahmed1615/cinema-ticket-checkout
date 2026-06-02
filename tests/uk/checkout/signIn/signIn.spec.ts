import { expect } from "@playwright/test";
import { allure } from "allure-playwright";
import { enrichTestMetadata } from "../../../../core/allure/allureMetadata";
import { test } from "../../../../fixtures/uk/playwright.fixtures";
import { SignInAssertions } from "./signIn.assertions";
import { getSignInData } from "./signIn.data";
import { SignInPage } from "../../../../pageObjectsManagers/uk/checkout/signIn/signIn.page";

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:3000";
const SIGN_IN_PATH = "/member-services/sign-in/";

test.beforeEach(async ({}, testInfo) => {
  await allure.epic("ODEON UK Booking");
  await allure.feature("Sign In");
  await enrichTestMetadata(testInfo);
});

test.describe("UK Sign In", () => {
  test("Sign In · UK · Page loads with all expected sign-in controls", async ({ page }) => {
    await allure.story("Sign in page displays email, password, and guest checkout controls");

    const data = getSignInData();
    const pageObject = new SignInPage(page);
    const assertions = new SignInAssertions(page);

    await page.goto(`${BASE_URL}${SIGN_IN_PATH}`);
    await pageObject.waitForSignInPageToLoad();
    await assertions.expectSignInPageLoaded();
    await assertions.expectSignInFormVisible();
    await assertions.expectEmailFieldVisible();
    await assertions.expectPasswordFieldVisible();
    await assertions.expectRememberMeVisible();
    await assertions.expectSignInButtonVisibleAndEnabled();
    await assertions.expectForgotPasswordLinkVisible(data);
    await assertions.expectGuestCheckoutSectionVisible(data);
    await assertions.expectSignUpSectionVisible();
  });

  test("Sign In · UK · User can fill credentials and submit the form", async ({ page }) => {
    await allure.story("User enters email and password and clicks sign in");

    const data = getSignInData();
    const pageObject = new SignInPage(page);
    const assertions = new SignInAssertions(page);

    await page.goto(`${BASE_URL}${SIGN_IN_PATH}`);
    await pageObject.waitForSignInPageToLoad();
    await pageObject.fillEmail(data.validEmail);
    await pageObject.fillPassword(data.validPassword);
    await pageObject.toggleRememberMe();
    await assertions.expectUserCredentialsFilled(data.validEmail, data.validPassword);
    await assertions.expectRememberMeChecked();
    await pageObject.clickSignIn();
    await expect(page).toHaveURL(/sign-in|member-services|checkout|payment/, { timeout: 10000 });
  });

  test("Sign In · UK · Guest checkout path is available", async ({ page }) => {
    await allure.story("Guest checkout action is visible and clickable");

    const data = getSignInData();
    const pageObject = new SignInPage(page);
    const assertions = new SignInAssertions(page);

    await page.goto(`${BASE_URL}${SIGN_IN_PATH}`);
    await pageObject.waitForSignInPageToLoad();
    await assertions.expectGuestCheckoutSectionVisible(data);
    await pageObject.clickContinueAsGuest();
    await expect(page).toHaveURL(/guest|checkout|payment|summary/, { timeout: 10000 });
  });

  test("Sign In · UK · Forgot Password navigates to password reset flow", async ({ page }) => {
    await allure.story("Forgot password link is visible and navigates to reset page");

    const data = getSignInData();
    const pageObject = new SignInPage(page);
    const assertions = new SignInAssertions(page);

    await page.goto(`${BASE_URL}${SIGN_IN_PATH}`);
    await pageObject.waitForSignInPageToLoad();
    await assertions.expectForgotPasswordLinkVisible(data);
    await pageObject.clickForgotPassword();
    await expect(page).toHaveURL(new RegExp(`${data.forgotPasswordHref}`), {
      timeout: 10000,
    });
  });

  test("Sign In · UK · Sign Up button is available and clickable", async ({ page }) => {
    await allure.story("Sign Up section is visible and can be clicked");

    const pageObject = new SignInPage(page);
    const assertions = new SignInAssertions(page);

    await page.goto(`${BASE_URL}${SIGN_IN_PATH}`);
    await pageObject.waitForSignInPageToLoad();
    await assertions.expectSignUpSectionVisible();
    await pageObject.clickSignUp();
    await expect(page).toHaveURL(/sign-up|register|member-services/, {
      timeout: 10000,
    });
  });
});
