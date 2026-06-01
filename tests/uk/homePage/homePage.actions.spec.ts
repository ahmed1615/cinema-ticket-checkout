import { test, expect } from '../../../fixtures/uk/playwright.fixtures';
import { HomePageAssertions } from './homePage.assertions';

test.describe('UK Odeon Home Page — authenticated', () => {
  let homePageAssertions: HomePageAssertions;

  test.beforeEach(async ({ homePage }) => {
    homePageAssertions = new HomePageAssertions(homePage);

    await test.step('Navigate to the UK Odeon home page', async () => {
      await homePage.navigateToHome();
    });

    await test.step('Ensure the authenticated home page is loaded', async () => {
      expect(await homePage.waitForAuthenticatedHomePage(300000)).toBe(true);
    });
  });

  test('should display the authenticated welcome content', async ({ homePage }) => {
    await test.step('Verify homepage headings and content sections are present', async () => {
      await homePageAssertions.expectAuthenticatedHomePage();
    });
  });

  test('should display the UK booking flow controls', async ({ homePage }) => {
    await test.step('Verify booking step buttons are visible', async () => {
      await homePageAssertions.expectBookingFlowButtons();
    });
  });

  test('should preserve home page URL and show footer', async ({ homePage }) => {
    await test.step('Verify home page title and footer visibility', async () => {
      expect(await homePage.getPageTitle()).toContain('ODEON');
      await homePageAssertions.expectFooterVisible();
    });
  });
});
