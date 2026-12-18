import { SmartImage } from '../ui/SmartImage';

interface PageHeroProps {
  imageId: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Natural height hero vs. compact band (coming-soon pages). */
  size?: 'band' | 'full';
}

/** Shared inner-page hero band with dark overlay. */
export function PageHero({ imageId, eyebrow, title, subtitle, size = 'band' }: PageHeroProps) {
  return (
    <section
      className={`relative flex items-end overflow-hidden bg-charcoal text-ivory ${
        size === 'full' ? 'h-[52vh] min-h-[360px]' : 'h-[42vh] min-h-[300px]'
      }`}
    >
      <div className="absolute inset-0">
        <SmartImage src={`https://images.unsplash.com/photo-${imageId}?auto=format&fit=crop&w=1920&q=80`} alt="" eager />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-charcoal/30" aria-hidden="true" />
      <div className="container-lux relative pb-14 pt-40">
        <p className="eyebrow text-gold-light">{eyebrow}</p>
        <h1 className="mt-3 font-serif text-5xl font-light leading-none md:text-6xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/75">{subtitle}</p>}
      </div>
    </section>
  );
}
