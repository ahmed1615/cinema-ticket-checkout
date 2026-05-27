/**
 * Selectors for the Playwright.dev Home Page.
 *
 * STRATEGY:
 * - Prefer data-testid attributes when available
 * - Fall back to semantic HTML (role, ARIA labels)
 * - Avoid brittle selectors (CSS classes, XPath, position-based)
 *
 * HOW TO CUSTOMIZE:
 * Replace these with selectors for your actual application.
 */

export interface HomePageSelectors {
  /** Main navigation bar container */
  navbar: string;
  /** "Get started" hero CTA button */
  heroGetStartedButton: string;
  /** Main hero heading (h1) */
  heroHeading: string;
  /** Search input */
  searchInput: string;
  /** GitHub star button / link in navbar */
  githubLink: string;
  /** Version badge (e.g. "v1.x") */
  versionBadge: string;
  /** Footer container */
  footer: string;
  /** Spain quick navigator date dropdown */
  quickNavigatorDateButton: string;
  /** Spain quick navigator sessions dropdown */
  quickNavigatorSessionsButton: string;
  /** Spain quick navigator buy tickets button */
  quickNavigatorBuyTicketsButton: string;
  /** Spain quick navigator validation message */
  quickNavigatorSelectMovieCinemaMessage: string;
  /** Notification close button (X) */
  notificationCloseButton: string;
  /** Top navigation: Cines */
  cinesNavLink: string;
  /** Top navigation: Peliculas */
  peliculasNavLink: string;
  /** Top navigation: Promociones */
  promocionesNavLink: string;
  /** Top navigation: Experiencias */
  experienciasNavLink: string;
  /** Top navigation: Programas */
  programasNavLink: string;
  /** Top navigation: Bonos */
  bonosNavLink: string;
  /** Header action: Inicia sesion */
  iniciaSesionButton: string;
  /** Header action: Registrate */
  registrateButton: string;
  /** Site picker location icon/button */
  locationIcon: string;
  /** Search icon in banner */
  searchIcon: string;
}

export const homePageSelectors: HomePageSelectors = {
  navbar: ".navbar",
  heroGetStartedButton: "a.getStarted_Sjon",
  heroHeading: "h1",
  searchInput: ".DocSearch-Button",
  githubLink: 'a[href*="github.com/microsoft/playwright"]',
  versionBadge: '.navbar__item[href*="/versions"]',
  footer: "footer",
  quickNavigatorDateButton:
    "#v-quick-navigator-dropdown__screening-date-input-button",
  quickNavigatorSessionsButton:
    "#v-quick-navigator-dropdown__showtime-input-button",
  quickNavigatorBuyTicketsButton:
    'button[id*="buy-tickets"], button:has-text("Comprar entradas")',
  quickNavigatorSelectMovieCinemaMessage:
    'span:has-text("Selecciona película / cine")',
  notificationCloseButton: ".v-notification__close-button",
  cinesNavLink: 'a:has-text("Cines")',
  peliculasNavLink: 'a:has-text("Películas")',
  promocionesNavLink: 'a:has-text("Promociones")',
  experienciasNavLink: 'a:has-text("Experiencias")',
  programasNavLink: 'a:has-text("Programas")',
  bonosNavLink: 'a:has-text("Bonos")',
  iniciaSesionButton: 'span:has-text("Inicia sesión")',
  registrateButton: 'span:has-text("Regístrate")',
  locationIcon: 'a[data-testid="site-picker-button"]',
  searchIcon: "img.banner-icon",
};
