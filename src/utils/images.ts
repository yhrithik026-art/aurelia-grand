/** Hotlink helper for royalty-free Unsplash photography with CDN sizing. */
export const unsplash = (id: string, w = 1400): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
