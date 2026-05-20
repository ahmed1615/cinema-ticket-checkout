/**
 * Types for Cinesa Oasiz page interactions
 */

export interface ShowtimeSession {
  time: string;
  format: string;
  available: boolean;
  experiences: string[];
}

export interface FilmInfo {
  id: string;
  title: string;
  posterUrl?: string;
  duration?: number;
  rating?: string;
  showtimes: ShowtimeSession[];
  experiences: string[];
}

export interface CinemaInfo {
  name: string;
  address: string;
  city?: string;
  zipCode?: string;
  screenCount?: number;
  features: string[];
}

export interface FilterOptions {
  city?: string;
  experience?: "LUXE" | "ISENSE" | "DBOX" | "VOSE";
  language?: "ORIGINAL" | "DUBBED";
  accessibility?: boolean;
}

export interface CarouselSlide {
  title: string;
  imageUrl: string;
  linkUrl?: string;
}
