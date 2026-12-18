/** Shared domain types — AURELIA GRAND (all data is fictional demo content). */

export type RoomCategory = 'Room' | 'Suite' | 'Penthouse';

export interface Room {
  slug: string;
  name: string;
  category: RoomCategory;
  tagline: string;
  description: string;
  longDescription: string;
  /** Size in square metres */
  sizeSqm: number;
  /** Max guests */
  guests: number;
  bed: string;
  view: string;
  pricePerNight: number;
  images: string[];
  amenities: string[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  origin: string;
  rating: number;
}

export type GalleryCategory =
  | 'Rooms & Suites'
  | 'Dining'
  | 'Pool & Spa'
  | 'Exterior'
  | 'Experiences';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
}

export interface Venue {
  id: string;
  name: string;
  type: string;
  description: string;
  image: string;
  hours: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface NavLink {
  label: string;
  path: string;
}

/** Demo booking state (never a real reservation). */
export interface BookingQuery {
  checkin: string;
  checkout: string;
  adults: number;
}
