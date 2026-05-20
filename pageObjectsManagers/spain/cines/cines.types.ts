/**
 * Type definitions for the Cines (Cinemas) page object
 */

export interface Cinema {
  name: string;
  location: string;
  index: number;
}

export interface CinemasFilter {
  city?: string;
  features?: string[];
  accessibility?: boolean;
}