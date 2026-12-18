/**
 * Unsplash CDN helper — royalty-free photography hotlinked with
 * on-the-fly sizing/quality params. All imagery of the fictional
 * AURELIA GRAND is sourced from Unsplash's free licence.
 */
export const unsplash = (id: string, w = 1400): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/** Curated image catalogue (Unsplash photo ids). */
export const IMAGES = {
  /** Cinematic hero — resort pool & palms at dusk */
  heroDusk: '1542314831-068cd1dbfeeb',
  /** Grand hotel façade, golden hour */
  hotelHero: '1564501049412-61c2a3083791',
  /** Luxury lobby interior */
  lobby: '1564078516393-cf04bd966897',
  /** Fine-dining room, warm candlelight */
  diningHero: '1466978913421-dad2ebd01d17',
  /** Plated fine dining */
  diningPlate: '1559339352-11d035aa65de',
  /** Infinity pool with view */
  poolHero: '1571896349842-33c89424de2d',
  /** Resort overview, palms */
  resortHero: '1520250497591-112f2f40a3f4',
  /** Spa stones & towels */
  spaHero: '1544161515-4ab6ce6db874',
  /** Hotel bedroom, soft light */
  roomHero: '1611892440504-42a792e24d32',
} as const;
