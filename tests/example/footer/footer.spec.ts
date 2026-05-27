/**
 * Footer tests for the example platform.
 */

import { expect } from "@playwright/test";
import { test } from "../../../fixtures/example/playwright.fixtures";
import { footerSelectors } from "../../../pageObjectsManagers/example/footer/footer.selectors";

test.describe("Footer", () => {
  test(
    "Click Atención al cliente and verify Todos los canales is present before and after back navigation",
    async ({ homePage, footer, page }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      await footer.clickAttentionOfClient();
      await expect(await footer.isTodosLosCanalesVisible()).toBeTruthy();

      await page.goBack();
      await expect(await footer.isTodosLosCanalesVisible()).toBeTruthy();
    },
  );

  test(
    "Click Quiénes somos and verify Acerca de Cinesa appears, then back navigation hides it",
    async ({ homePage, footer, page }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      await footer.clickQuienesSomos();
      await expect(await footer.isAcercaDeCinesaVisible()).toBeTruthy();

      await page.goBack();
      await expect(await footer.isAcercaDeCinesaVisible()).toBeFalsy();
    },
  );

  test(
    "Click Trabajar con nosotros and verify Crear alertas appears, then back navigation hides it",
    async ({ homePage, footer, page }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      await footer.clickTrabajarConNosotros();
      await expect(await footer.isCrearAlertasVisible()).toBeTruthy();

      await page.goBack();
      await expect(await footer.isCrearAlertasVisible()).toBeFalsy();
    },
  );

  test(
    "Click Cinesa Business and verify PARTICULARES and TARJETAS REGALO appear, then back hides both",
    async ({ homePage, footer, page }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      await footer.clickCinesaBusiness();
      await expect(await footer.isParticularesVisible()).toBeTruthy();
      await expect(await footer.isTarjetasRegaloVisible()).toBeTruthy();

      await page.goBack();
      await expect(await footer.isParticularesVisible()).toBeFalsy();
      await expect(await footer.isTarjetasRegaloVisible()).toBeFalsy();
    },
  );

  test(
    "Click Sales Premium and verify premium heading appears, then back navigation hides it",
    async ({ homePage, footer, page }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      await footer.clickSalesPremium();
      await expect(await footer.isPremiumHeadingVisible()).toBeTruthy();

      await page.goBack();
      await expect(await footer.isPremiumHeadingVisible()).toBeFalsy();
    },
  );

  test(
    "Click Events and verify new tab opens with the events page element",
    async ({ homePage, footer, page }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      const [newPage] = await Promise.all([
        page.context().waitForEvent("page"),
        footer.clickEvents(),
      ]);

      await newPage.waitForLoadState("domcontentloaded");
      await expect(newPage.locator(footerSelectors.eventsTabMarker)).toBeVisible();
    },
  );

  test(
    "Click Ciclo and verify Ciclos heading appears, then back navigation keeps it present",
    async ({ homePage, footer, page }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      await footer.clickCiclo();
      await expect(await footer.isCicloHeadingVisible()).toBeTruthy();

      await page.goBack();
      await expect(await footer.isCicloHeadingVisible()).toBeTruthy();
    },
  );

  test(
    "Click Infantil and verify family cinema heading appears, then back navigation hides it",
    async ({ homePage, footer, page }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      await footer.clickInfantil();
      await expect(await footer.isInfantilHeadingVisible()).toBeTruthy();

      await page.goBack();
      await expect(await footer.isInfantilHeadingVisible()).toBeFalsy();
    },
  );

  test(
    "Click Blog-Cine and verify the blog logo appears, then back navigation hides it",
    async ({ homePage, footer, page }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      await footer.clickBlogCine();
      await expect(await footer.isBlogCineLogoVisible()).toBeTruthy();

      await page.goBack();
      await expect(await footer.isBlogCineLogoVisible()).toBeFalsy();
    },
  );

  test(
    "Click Política y cookies and verify the cookies policy heading appears, then back navigation hides it",
    async ({ homePage, footer, page }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      await footer.clickPoliticaCookies();
      await expect(await footer.isPoliticaCookiesHeadingVisible()).toBeTruthy();

      await page.goBack();
      await expect(await footer.isPoliticaCookiesHeadingVisible()).toBeFalsy();
    },
  );

  test(
    "Click Documentos legales and verify legal privacy heading appears, then back navigation keeps it present",
    async ({ homePage, footer, page }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      await footer.clickDocumentsLegal();
      await expect(await footer.isDocumentsLegalHeadingVisible()).toBeTruthy();

      await page.goBack();
      await expect(await footer.isDocumentsLegalHeadingVisible()).toBeTruthy();
    },
  );

  test(
    "Click Esclavitud Moderna and ensure a single PDF tab opens",
    async ({ homePage, footer, page }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      const [newPage] = await Promise.all([
        page.context().waitForEvent("page"),
        footer.clickEsclavitudModerna(),
      ]);

      await newPage.waitForLoadState("domcontentloaded");
      expect(page.context().pages().length).toBe(2);
      await expect(newPage.url()).toContain(".pdf");
    },
  );

  test(
    "E2E · Navigate through multiple footer links with scroll and assertions",
    async ({ homePage, footer, page }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      // 1. Click Quiénes somos and verify
      await footer.clickQuienesSomos();
      await expect(await footer.isAcercaDeCinesaVisible()).toBeTruthy();

      // 2. Scroll down and click Events
      await footer.scrollToFooter();
      const [eventsTab] = await Promise.all([
        page.context().waitForEvent("page"),
        footer.clickEvents(),
      ]);
      await eventsTab.waitForLoadState("domcontentloaded");
      await eventsTab.close();

      // 3. Scroll down and click Ciclo
      await footer.scrollToFooter();
      await footer.clickCiclo();
      await expect(await footer.isCicloHeadingVisible()).toBeTruthy();

      // 4. Scroll down and click Infantil
      await footer.scrollToFooter();
      await footer.clickInfantil();
      await expect(await footer.isInfantilHeadingVisible()).toBeTruthy();

      // 5. Scroll down and click Blog de Cine
      await footer.scrollToFooter();
      await footer.clickBlogCine();
      await expect(await footer.isBlogCineLogoVisible()).toBeTruthy();

      // 6. Scroll down and click Política y cookies
      await footer.scrollToFooter();
      await footer.clickPoliticaCookies();
      await expect(await footer.isPoliticaCookiesHeadingVisible()).toBeTruthy();

      // 7. Scroll down and click Documentos legales
      await footer.scrollToFooter();
      await footer.clickDocumentsLegal();
      await expect(await footer.isDocumentsLegalHeadingVisible()).toBeTruthy();
    },
  );

  test(
    "Verify social media bar is visible with all social links (Facebook, Twitter, Instagram, LinkedIn, TikTok, YouTube)",
    async ({ homePage, footer }) => {
      await homePage.navigateToHome();
      await footer.scrollToFooter();

      // Verify social box container
      await expect(await footer.isSocialBoxVisible()).toBeTruthy();

      // Verify all social media links are visible
      await expect(await footer.isFacebookLinkVisible()).toBeTruthy();
      await expect(await footer.isTwitterLinkVisible()).toBeTruthy();
      await expect(await footer.isInstagramLinkVisible()).toBeTruthy();
      await expect(await footer.isLinkedinLinkVisible()).toBeTruthy();
      await expect(await footer.isTiktokLinkVisible()).toBeTruthy();
      await expect(await footer.isYoutubeLinkVisible()).toBeTruthy();

      // Verify correct URLs
      const facebookUrl = await footer.getFacebookUrl();
      const twitterUrl = await footer.getTwitterUrl();
      const instagramUrl = await footer.getInstagramUrl();
      const linkedinUrl = await footer.getLinkedinUrl();
      const tiktokUrl = await footer.getTiktokUrl();
      const youtubeUrl = await footer.getYoutubeUrl();

      expect(facebookUrl).toContain("facebook.com/cinesa.es");
      expect(twitterUrl).toContain("twitter.com/Cinesa");
      expect(instagramUrl).toContain("instagram.com/cinesa.es");
      expect(linkedinUrl).toContain("linkedin.com/company/98547");
      expect(tiktokUrl).toContain("tiktok.com/@cinesa.es");
      expect(youtubeUrl).toContain("youtube.com/c/cinesa");
    },
  );
});
