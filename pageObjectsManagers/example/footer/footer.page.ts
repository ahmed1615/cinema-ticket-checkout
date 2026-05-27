/**
 * Footer Page Object
 *
 * Minimal footer page object for simple footer interactions.
 */

import type { Page } from "@playwright/test";
import { WebActions } from "../../../core/webactions/webActions";
import { footerSelectors } from "./footer.selectors";

export class FooterPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async scrollToFooter(): Promise<void> {
    await this.webActions.scrollIntoView(
      footerSelectors.footerRoot,
      "footerRoot",
      30000,
    );
  }

  async isFooterVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.footerRoot);
  }

  async clickAttentionOfClient(): Promise<void> {
    await this.webActions.click(
      footerSelectors.attentionOfClientLink,
      "attentionOfClientLink",
    );
  }

  async isTodosLosCanalesVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.todosLosCanales);
  }

  async clickQuienesSomos(): Promise<void> {
    await this.webActions.click(
      footerSelectors.quienesSomosLink,
      "quienesSomosLink",
    );
  }

  async isAcercaDeCinesaVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.acercaDeCinesaHeading);
  }

  async clickTrabajarConNosotros(): Promise<void> {
    await this.webActions.click(
      footerSelectors.trabajarConNosotrosLink,
      "trabajarConNosotrosLink",
    );
  }

  async isCrearAlertasVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.crearAlertasText);
  }

  async clickCinesaBusiness(): Promise<void> {
    await this.webActions.click(
      footerSelectors.cinesaBusinessLink,
      "cinesaBusinessLink",
    );
  }

  async isParticularesVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.particularesText);
  }

  async isTarjetasRegaloVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.tarjetasRegaloText);
  }

  async clickSalesPremium(): Promise<void> {
    await this.webActions.click(
      footerSelectors.salesPremiumLink,
      "salesPremiumLink",
    );
  }

  async isPremiumHeadingVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.premiumHeading);
  }

  async clickEvents(): Promise<void> {
    await this.webActions.click(footerSelectors.eventsLink, "eventsLink");
  }

  async clickCiclo(): Promise<void> {
    await this.webActions.click(footerSelectors.cicloLink, "cicloLink");
  }

  async isCicloHeadingVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.cicloHeading);
  }

  async clickInfantil(): Promise<void> {
    await this.webActions.click(footerSelectors.infantilLink, "infantilLink");
  }

  async isInfantilHeadingVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.infantilHeading);
  }

  async clickBlogCine(): Promise<void> {
    await this.webActions.click(footerSelectors.blogCineLink, "blogCineLink");
  }

  async isBlogCineLogoVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.blogCineLogo);
  }

  async clickPoliticaCookies(): Promise<void> {
    await this.webActions.click(
      footerSelectors.politicaCookiesLink,
      "politicaCookiesLink",
    );
  }

  async isPoliticaCookiesHeadingVisible(): Promise<boolean> {
    return await this.webActions.isVisible(
      footerSelectors.politicaCookiesHeading,
    );
  }

  async clickDocumentsLegal(): Promise<void> {
    await this.webActions.click(
      footerSelectors.documentsLegalLink,
      "documentsLegalLink",
    );
  }

  async isDocumentsLegalHeadingVisible(): Promise<boolean> {
    return await this.webActions.isVisible(
      footerSelectors.documentsLegalHeading,
    );
  }

  async clickEsclavitudModerna(): Promise<void> {
    await this.webActions.click(
      footerSelectors.esclavitudModernaLink,
      "esclavitudModernaLink",
    );
  }

  async clickCines(): Promise<void> {
    await this.webActions.click(footerSelectors.cinesLink, "cinesLink");
  }

  async isSocialBoxVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.socialBox);
  }

  async isFacebookLinkVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.facebookLink);
  }

  async isTwitterLinkVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.twitterLink);
  }

  async isInstagramLinkVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.instagramLink);
  }

  async isLinkedinLinkVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.linkedinLink);
  }

  async isTiktokLinkVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.tiktokLink);
  }

  async isYoutubeLinkVisible(): Promise<boolean> {
    return await this.webActions.isVisible(footerSelectors.youtubeLink);
  }

  async getFacebookUrl(): Promise<string | null> {
    return await this.webActions.page.locator(
      footerSelectors.facebookLink,
    ).getAttribute("href");
  }

  async getTwitterUrl(): Promise<string | null> {
    return await this.webActions.page.locator(footerSelectors.twitterLink).getAttribute("href");
  }

  async getInstagramUrl(): Promise<string | null> {
    return await this.webActions.page.locator(
      footerSelectors.instagramLink,
    ).getAttribute("href");
  }

  async getLinkedinUrl(): Promise<string | null> {
    return await this.webActions.page.locator(footerSelectors.linkedinLink).getAttribute("href");
  }

  async getTiktokUrl(): Promise<string | null> {
    return await this.webActions.page.locator(footerSelectors.tiktokLink).getAttribute("href");
  }

  async getYoutubeUrl(): Promise<string | null> {
    return await this.webActions.page.locator(footerSelectors.youtubeLink).getAttribute("href");
  }
}
