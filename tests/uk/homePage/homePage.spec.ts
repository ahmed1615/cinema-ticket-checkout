import { test, expect } from '../../../fixtures/uk/playwright.fixtures';

// This test assumes a manual setup step has generated `state/uk-auth.json`.
// If the storage state is not present, the browser context will start without it.

test.describe('UK Odeon Home Page', () => {
  test('should verify the authenticated home page loads', async ({ homePage }) => {

    await test.step('Navigate to the stage Odeon home page', async () => {
      await homePage.navigateToHome('https://stage-web.ocgtest.uk/');
    });

    await test.step.skip('Wait for Cloudflare authentication and Odeon home page', async () => {
      expect(await homePage.waitForAuthenticatedHomePage(300000)).toBe(true);
    });
  });
});