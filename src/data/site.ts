import type { NavLink } from '../types';
import { unsplash, IMAGES } from './images';

/** AURELIA GRAND — fictional hotel identity & global settings (demo content). */
export const SITE = {
  name: 'AURELIA GRAND',
  tagline: 'Hotel & Spa · Est. 1926',
  description:
    'A fictional five-star boutique hotel on the Mediterranean riviera — an editorial demonstration of premium hospitality design.',
  phone: '+33 4 00 000 000',
  email: 'stay@aureliagrand.example',
  address: ['12 Aurèle Promenade', 'Santelle Bay, French Riviera'],
  demoNotice:
    'Aurelia Grand is a fictional hotel. All rooms, rates, testimonials and reservations on this website are demonstration content only — no real bookings are made.',
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Rooms & Suites', path: '/rooms' },
  { label: 'Dining', path: '/dining' },
  { label: 'Experiences', path: '/experiences' },
  { label: 'Gallery', path: '/gallery' },
];

export const HERO_IMAGE = unsplash(IMAGES.heroDusk, 1920);

export const BOOKING_CTA_IMAGE = unsplash(IMAGES.poolHero, 1920);
