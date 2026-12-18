import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { TESTIMONIALS } from '../../data/testimonials';

/** Guest testimonials — auto-advancing carousel (fictional demo content). */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = TESTIMONIALS.length;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), 6000);
    return () => window.clearInterval(id);
  }, [paused, count]);

  const current = TESTIMONIALS[index];

  return (
    <section
      className="bg-white py-20 lg:py-28"
      aria-labelledby="testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-lux">
        <SectionHeading
          eyebrow="Guest Book"
          title={<span id="testimonials">Words From <em className="not-italic text-gold-dark">Our Guests</em></span>}
        />

        <div className="relative mx-auto mt-12 max-w-3xl text-center">
          <Quote size={40} strokeWidth={1} className="mx-auto text-gold/40" aria-hidden="true" />

          <figure key={current.id} className="animate-fadeIn" aria-live="polite">
            <blockquote className="mt-6 font-serif text-2xl font-light italic leading-snug text-charcoal md:text-3xl">
              “{current.quote}”
            </blockquote>
            <figcaption className="mt-7">
              <span className="flex justify-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-gold text-gold" aria-hidden="true" />
                ))}
              </span>
              <p className="mt-4 text-sm font-medium tracking-wide">{current.name}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-charcoal/50">{current.origin}</p>
            </figcaption>
          </figure>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => setIndex((index - 1 + count) % count)}
              className="flex h-10 w-10 items-center justify-center border border-charcoal/15 transition-colors hover:border-gold hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            >
              <ChevronLeft size={17} strokeWidth={1.5} />
            </button>
            <div className="flex gap-2.5">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                    i === index ? 'w-6 bg-gold' : 'bg-charcoal/20 hover:bg-charcoal/40'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setIndex((index + 1) % count)}
              className="flex h-10 w-10 items-center justify-center border border-charcoal/15 transition-colors hover:border-gold hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            >
              <ChevronRight size={17} strokeWidth={1.5} />
            </button>
          </div>

          <p className="mt-8 text-[11px] text-charcoal/40">
            Fictional testimonials — demonstration content only.
          </p>
        </div>
      </div>
    </section>
  );
}
