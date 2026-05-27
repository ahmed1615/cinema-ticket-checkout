/**
 * Types for the Atención al Cliente page object
 */

export interface AtencionAlClienteCategory {
  title: string;
  href?: string;
}

export interface AtencionAlClientePageContent {
  heading: string;
  searchQuery: string;
  categories: AtencionAlClienteCategory[];
}
