/**
 * Selectors for the example Footer component.
 */

export interface FooterSelectors {
  footerRoot: string;
  attentionOfClientLink: string;
  todosLosCanales: string;
  quienesSomosLink: string;
  acercaDeCinesaHeading: string;
  trabajarConNosotrosLink: string;
  crearAlertasText: string;
  cinesaBusinessLink: string;
  particularesText: string;
  tarjetasRegaloText: string;
  salesPremiumLink: string;
  premiumHeading: string;
  eventsLink: string;
  eventsTabMarker: string;
  cicloLink: string;
  cicloHeading: string;
  infantilLink: string;
  infantilHeading: string;
  blogCineLink: string;
  blogCineLogo: string;
  politicaCookiesLink: string;
  politicaCookiesHeading: string;
  documentsLegalLink: string;
  documentsLegalHeading: string;
  esclavitudModernaLink: string;
  cinesLink: string;
  socialBox: string;
  facebookLink: string;
  twitterLink: string;
  instagramLink: string;
  linkedinLink: string;
  tiktokLink: string;
  youtubeLink: string;
}

export const footerSelectors: FooterSelectors = {
  footerRoot: "footer",
  attentionOfClientLink: 'footer a:has-text("Atención al cliente")',
  todosLosCanales: 'div[title="Todos los canales"]',
  quienesSomosLink: 'footer a:has-text("Quiénes somos")',
  acercaDeCinesaHeading: '//h2[normalize-space()="Acerca de Cinesa"]',
  trabajarConNosotrosLink: 'footer a:has-text("Trabajar con nosotros")',
  crearAlertasText: '//span[normalize-space()="Crear alertas"]',
  cinesaBusinessLink: 'footer a:has-text("Cinesa Business")',
  particularesText: '//span[normalize-space()="PARTICULARES"]',
  tarjetasRegaloText: '//span[normalize-space()="TARJETAS REGALO"]',
  salesPremiumLink: 'footer a:has-text("Sales Premium")',
  premiumHeading: '//h1[normalize-space()="Disfruta de las mejores salas premium en Cinesa"]',
  eventsLink: 'footer a:has-text("Eventos")',
  eventsTabMarker: '//h1',
  cicloLink: 'footer a:has-text("Ciclo")',
  cicloHeading: '//h1[normalize-space()="Ciclos"]',
  infantilLink: 'footer a:has-text("Infantil")',
  infantilHeading: '//h1[normalize-space()="Vive el cine en familia con Cinesa"]',
  blogCineLink: 'footer a:has-text("Blog-Cine")',
  blogCineLogo: "//div[@class='blog-landing-page-logo']//img",
  politicaCookiesLink: 'footer a:has-text("Política y cookies")',
  politicaCookiesHeading: "//h1[normalize-space()='POLÍTICA DE GESTIÓN DE COOKIES']",
  documentsLegalLink: 'footer a:has-text("Documentos legales")',
  documentsLegalHeading: "//h2[normalize-space()='Documentos legales y privacidad']",
  esclavitudModernaLink: 'footer a:has-text("Esclavitud Moderna")',
  cinesLink: '//a[normalize-space()="Cines"]',
  socialBox: "//ul[@class='copyrights--social_box']",
  facebookLink: "//ul[@class='copyrights--social_box']//a[@class='social--icon social--facebook']",
  twitterLink: "//ul[@class='copyrights--social_box']//a[@class='social--icon social--twitter']",
  instagramLink: "//ul[@class='copyrights--social_box']//a[@class='social--icon social--instagram']",
  linkedinLink: "//ul[@class='copyrights--social_box']//a[@class='social--icon social--linkedin']",
  tiktokLink: "//ul[@class='copyrights--social_box']//a[@class='social--icon social--tik-tok']",
  youtubeLink: "//ul[@class='copyrights--social_box']//a[@class='social--icon social--youtube']",
};
