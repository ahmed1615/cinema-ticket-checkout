export interface PromocionesSelectors {
  // Root and main container
  pageWrapper: string;
  mainContainer: string;

  // Hero section
  heroImage: string;
  heroImageTransparent: string;

  // Filters section
  filtersSection: string;
  filterAllRadio: string;
  filterOffersRadio: string;
  filterCompetitionsRadio: string;
  filterAllLabel: string;
  filterOffersLabel: string;
  filterCompetitionsLabel: string;

  // Offers section
  offersContainer: string;
  offerItemSection: string;

  // Offer item structure
  offerItemImageBlock: string;
  offerItemImage: string;
  offerItemImageLink: string;
  offerItemTextBlock: string;
  offerItemTitle: string;
  offerItemDescription: string;
  offerItemExpiryDate: string;
  offerItemCTABlock: string;
  offerItemCTAButton: string;
}

export const promocionesSelectors: PromocionesSelectors = {
  // Root and main container
  pageWrapper: ".page-wrapper",
  mainContainer: ".container-lg-padding",

  // Hero section
  heroImage: "picture.hero-image",
  heroImageTransparent: "picture.hero-image.transparent",

  // Filters section
  filtersSection: ".offers-competition-landing__filters-section",
  filterAllRadio: "#filterAll",
  filterOffersRadio: "#filterOffers",
  filterCompetitionsRadio: "#filterCompetition",
  filterAllLabel: "label[for='filterAll']",
  filterOffersLabel: "label[for='filterOffers']",
  filterCompetitionsLabel: "label[for='filterCompetition']",

  // Offers section
  offersContainer: ".offers-competition-landing__offer-item-section",
  offerItemSection: ".offers-competition-landing__offer-item-section",

  // Offer item structure
  offerItemImageBlock: ".offer-item-img-block",
  offerItemImage: ".offer-item-img-block picture",
  offerItemImageLink: ".offer-item-img-block a",
  offerItemTextBlock: ".offer-item-text-block",
  offerItemTitle: ".offer-title",
  offerItemDescription: ".offer-item-text-block span",
  offerItemExpiryDate: ".offer-expiry",
  offerItemCTABlock: ".offer-item-cta-block",
  offerItemCTAButton: ".offer-item-cta-block .btn",
};
