import { ArrowRight, Plus } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { SmartImage } from '../ui/SmartImage';
import { GALLERY_ITEMS } from '../../data/gallery';

/** Five-image editorial collage teasing the full gallery. */
export function GalleryTeaser() {
  // Curated spread: one tall, two standard, two small.
  const picks = [GALLERY_ITEMS[0], GALLERY_ITEMS[1], GALLERY_ITEMS[2], GALLERY_ITEMS[3], GALLERY_ITEMS[4]];

  return (
    <section className="py-20 lg:py-28" aria-labelledby="gallery-teaser">
      <div className="container-lux">
        <SectionHeading
          eyebrow="Visual Journal"
          title={<span id="gallery-teaser">The House, <em className="not-italic text-gold-dark">in Frames</em></span>}
          description="A glimpse of the light, texture and theatre of Aurelia Grand."
        />

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4 md:auto-rows-[240px]">
          {/* Tall feature */}
          <div className="reveal group relative row-span-2 col-span-2 overflow-hidden md:col-span-2">
            <div className="h-full min-h-[260px] w-full transition-transform duration-700 group-hover:scale-105 md:min-h-0">
              <SmartImage src={picks[0].src} alt={picks[0].alt} />
            </div>
          </div>
          {/* Four surrounding frames */}
          {picks.slice(1).map((item, i) => (
            <div key={item.id} className="reveal group relative overflow-hidden" style={{ transitionDelay: `${(i + 1) * 90}ms` }}>
              <div className="aspect-[4/3] h-full w-full transition-transform duration-700 group-hover:scale-105 md:aspect-auto">
                <SmartImage src={item.src} alt={item.alt} />
              </div>
              <span
                className="pointer-events-none absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center bg-ivory/90 text-charcoal opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              >
                <Plus size={15} />
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button to="/gallery" variant="outline-dark">
            View Full Gallery
            <ArrowRight size={15} strokeWidth={1.5} />
          </Button>
        </div>
      </div>
    </section>
  );
}
