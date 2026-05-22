/**
 * Types for the Programas page object
 */

export interface ProgramasProgramCard {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ProgramasPageContent {
  heroTitle: string;
  heroSubtitle?: string;
  programsSectionTitle: string;
  programCards: ProgramasProgramCard[];
}
