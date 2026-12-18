import type { Room } from '../types';
import { unsplash } from '../utils/images';

/** Fictional room inventory — demonstration data only. */
export const ROOMS: Room[] = [
  {
    slug: 'deluxe-garden-room',
    name: 'Deluxe Garden Room',
    category: 'Room',
    tagline: 'Ground-floor calm opening onto the oleander gardens.',
    description:
      'A serene retreat dressed in linen and pale oak, with floor-to-ceiling glass doors that open onto private sitting steps in the gardens.',
    longDescription:
      'The Deluxe Garden Room is the quietest address in the house. Interiors of pale oak, hand-troweled lime plaster and crisp white linen frame views onto the oleander gardens, while full-height glass doors dissolve the boundary between room and terrace. A marble bathroom with a rain shower and bespoke Le Labo-inspired amenities completes the retreat.',
    sizeSqm: 42,
    guests: 2,
    bed: 'King bed',
    view: 'Gardens',
    pricePerNight: 420,
    images: [
      unsplash('1618773928121-c32242e63f39', 1400),
      unsplash('1590490360182-c33d57733427', 1400),
      unsplash('1517840901100-8179e982acb7', 1400),
    ],
    amenities: ['Rain shower', 'Nespresso machine', 'Garden terrace', 'Smart TV', 'Mini bar', 'Climate control'],
    featured: true,
  },
  {
    slug: 'premier-seaview-room',
    name: 'Premier Sea View Room',
    category: 'Room',
    tagline: 'Sunrise over the bay, from the comfort of crisp linen.',
    description:
      'A light-flooded room above the cypress roofs, its private balcony looking east across the Mediterranean to the headlands.',
    longDescription:
      'Perched on the third floor, the Premier Sea View Room greets the day with a panorama of open water. A private balcony with a bistro table for two, a dressing alcove in smoked oak, and a bathroom in book-matched travertine make long mornings entirely reasonable.',
    sizeSqm: 48,
    guests: 2,
    bed: 'King bed',
    view: 'Mediterranean Sea',
    pricePerNight: 560,
    images: [
      unsplash('1540518614846-7eded433c457', 1400),
      unsplash('1512918728675-ed5a9ecdebfd', 1400),
      unsplash('1611892440504-42a792e24d32', 1400),
    ],
    amenities: ['Sea-view balcony', 'Rain shower', 'Dressing alcove', 'Mini bar', 'Nespresso machine', 'Climate control'],
    featured: true,
  },
  {
    slug: 'aurelia-junior-suite',
    name: 'Aurelia Junior Suite',
    category: 'Suite',
    tagline: 'A drawing room of one’s own, two streets from the sea.',
    description:
      'Our signature suite pairs a moody, panelled bedroom with a separate salon bathed in afternoon light.',
    longDescription:
      'The Aurelia Junior Suite is a study in contrast — a cocooning bedroom in deep charcoal and walnut, and a bright corner salon in ivory bouclé where afternoons dissolve. The marble bathroom carries a double vanity and a bathtub set beneath a starlit skylight.',
    sizeSqm: 64,
    guests: 3,
    bed: 'King bed + daybed',
    view: 'Town & Gardens',
    pricePerNight: 780,
    images: [
      unsplash('1578683010236-d716f9a3f461', 1400),
      unsplash('1611892440504-42a792e24d32', 1400),
      unsplash('1595576508898-0ad5c879a061', 1400),
    ],
    amenities: ['Separate salon', 'Bathtub & rain shower', 'Nespresso machine', 'Record player', 'Mini bar', 'Butler service'],
    featured: true,
  },
  {
    slug: 'terrace-suite',
    name: 'Terrace Suite',
    category: 'Suite',
    tagline: 'Private dining under string lights, above the bay.',
    description:
      'A generous suite with a wraparound terrace, an outdoor bathtub and a dining table reserved for the sunset hour.',
    longDescription:
      'The Terrace Suite lives outdoors as much as in. Its wraparound terrace — shaded by a century-old pergola — carries an outdoor bathtub, a linen-dressed dining table and uninterrupted views over the rooftops to the sea. Inside, a king bedroom and a lounge in warm neutrals keep the pace unhurried.',
    sizeSqm: 82,
    guests: 3,
    bed: 'King bed + sofa bed',
    view: 'Bay & Rooftops',
    pricePerNight: 980,
    images: [
      unsplash('1600607687939-ce8a6c25118c', 1400),
      unsplash('1600607687920-4e2a34cf8d59', 1400),
      unsplash('1522708323590-d24dbb6b0267', 1400),
    ],
    amenities: ['Wraparound terrace', 'Outdoor bathtub', 'Private dining', 'Rain shower', 'Mini bar', 'Butler service'],
  },
  {
    slug: 'signature-royal-suite',
    name: 'Signature Royal Suite',
    category: 'Suite',
    tagline: 'The corner of the hotel where the century settles in.',
    description:
      'Two bedrooms, a formal salon and a domed ceiling from 1926 — the grandest interior under our roof.',
    longDescription:
      'Housed in the hotel’s original 1926 corner pavilion, the Signature Royal Suite pairs a domed formal salon with two serene bedrooms. Antique brass, restored parquet and a marble fireplace meet every modern comfort, including a dedicated butler and a press-of-a-button private bar.',
    sizeSqm: 120,
    guests: 4,
    bed: '2 × King beds',
    view: 'Panoramic Sea',
    pricePerNight: 1450,
    images: [
      unsplash('1616486338812-3dadae4b4ace', 1400),
      unsplash('1618221195710-dd6b41faaea6', 1400),
      unsplash('1600210492486-724fe5c67fb0', 1400),
    ],
    amenities: ['Two bedrooms', 'Formal salon', 'Fireplace', 'Dedicated butler', 'Bathtub & rain shower', 'Private bar'],
  },
  {
    slug: 'grand-aurelia-penthouse',
    name: 'Grand Aurelia Penthouse',
    category: 'Penthouse',
    tagline: 'The whole sky, a private pool, and nothing else.',
    description:
      'The crown of the hotel: a full-floor penthouse with a heated plunge pool on its own private sky terrace.',
    longDescription:
      'Occupying the entire top floor, the Grand Aurelia Penthouse is a private villa in the sky. A heated plunge pool anchors the wraparound sky terrace, while inside — three bedrooms, a chef’s kitchen, a cinema lounge and a dining room for eight — the horizon is a constant companion.',
    sizeSqm: 180,
    guests: 6,
    bed: '3 × King beds',
    view: 'Panoramic Sky Terrace',
    pricePerNight: 2400,
    images: [
      unsplash('1568495248636-6432b97bd949', 1400),
      unsplash('1611048267451-e6ed903d4a38', 1400),
      unsplash('1571896349842-33c89424de2d', 1400),
    ],
    amenities: ['Private plunge pool', 'Sky terrace', 'Chef’s kitchen', 'Cinema lounge', 'Dedicated butler', 'Airport transfer'],
  },
];

export const FEATURED_ROOMS = ROOMS.filter((r) => r.featured);

export const getRoomBySlug = (slug: string | undefined): Room | undefined =>
  ROOMS.find((r) => r.slug === slug);
