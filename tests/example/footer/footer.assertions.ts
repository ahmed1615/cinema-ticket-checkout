/**
 * Footer Assertions
 *
 * Use this class to centralize all footer visibility and navigation assertions.
 */

import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { allure } from "allure-playwright";
import { footerSelectors } from "../../../pageObjectsManagers/example/footer/footer.selectors";
import type { FooterData } from "./footer.data";

export class FooterAssertions {
  constructor(private readonly page: Page) {}

  async expectFooterVisible(): Promise<void> {
    await allure.step("[ASSERT] Footer is visible", async () => {
      await expect(this.page.locator(footerSelectors.footerRoot)).toBeVisible();
    });
  }

  async expectCopyrightTextVisible(data: FooterData): Promise<void> {
    await allure.step("[ASSERT] Footer copyright text is visible", async () => {
      await expect(this.page.locator(footerSelectors.copyrightText)).toContainText(
        data.expectedCopyrightText,
      );
    });
  }

  async expectPrivacyPolicyLinkVisible(): Promise<void> {
    await allure.step("[ASSERT] Privacy Policy link is visible", async () => {
      await expect(this.page.locator(footerSelectors.privacyPolicyLink)).toBeVisible();
    });
  }

  async expectTermsAndConditionsLinkVisible(): Promise<void> {
    await allure.step("[ASSERT] Terms and Conditions link is visible", async () => {
      await expect(this.page.locator(footerSelectors.termsAndConditionsLink)).toBeVisible();
    });
  }

  async expectPrivacyPolicyUrl(data: FooterData): Promise<void> {
    await allure.step("[ASSERT] Privacy Policy URL is correct", async () => {
      await expect(this.page).toHaveURL(data.privacyPolicyUrl);
    });
  }

  async expectTermsAndConditionsUrl(data: FooterData): Promise<void> {
    await allure.step("[ASSERT] Terms and Conditions URL is correct", async () => {
      await expect(this.page).toHaveURL(data.termsAndConditionsUrl);
    });
  }
}
