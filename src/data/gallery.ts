import type { GalleryItem } from '../types';
import { unsplash } from '../utils/images';

/** Fictional gallery manifest — royalty-free Unsplash photography. */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    src: unsplash('1571896349842-33c89424de2d', 1600),
    alt: 'Infinity pool overlooking the Mediterranean at the fictional Aurelia Grand',
    category: 'Pool & Spa',
  },
  {
    id: 'g2',
    src: unsplash('1611892440504-42a792e24d32', 1200),
    alt: 'Suite bedroom in warm linen tones',
    category: 'Rooms & Suites',
  },
  {
    id: 'g3',
    src: unsplash('1466978913421-dad2ebd01d17', 1200),
    alt: 'Candlelit fine-dining room',
    category: 'Dining',
  },
  {
    id: 'g4',
    src: unsplash('1544161515-4ab6ce6db874', 1200),
    alt: 'Spa still life with stones and towels',
    category: 'Pool & Spa',
  },
  {
    id: 'g5',
    src: unsplash('1520250497591-112f2f40a3f4', 1600),
    alt: 'Resort façade among the palms at golden hour',
    category: 'Exterior',
  },
  {
    id: 'g6',
    src: unsplash('1559339352-11d035aa65de', 1200),
    alt: 'Plated signature dish at Restaurant Aurèle',
    category: 'Dining',
  },
  {
    id: 'g7',
    src: unsplash('1564078516393-cf04bd966897', 1200),
    alt: 'Marble lobby of the fictional Aurelia Grand',
    category: 'Exterior',
  },
  {
    id: 'g8',
    src: unsplash('1590490360182-c33d57733427', 1200),
    alt: 'Premier room with sea view',
    category: 'Rooms & Suites',
  },
  {
    id: 'g9',
    src: unsplash('1600334129128-685c5582fd35', 1200),
    alt: 'Spa treatment suite',
    category: 'Pool & Spa',
  },
  {
    id: 'g10',
    src: unsplash('1514362545857-3bc16c4c7d1b', 1200),
    alt: 'Cocktails at Ciel Rooftop Bar',
    category: 'Dining',
  },
  {
    id: 'g11',
    src: unsplash('1567899378494-47b22a2ae96a', 1200),
    alt: 'Private yacht charter at sea',
    category: 'Experiences',
  },
  {
    id: 'g12',
    src: unsplash('1506377247377-2a5b3b417ebb', 1200),
    alt: 'Vineyard rows in evening light',
    category: 'Experiences',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Rooms & Suites',
  'Dining',
  'Pool & Spa',
  'Exterior',
  'Experiences',
] as const;
