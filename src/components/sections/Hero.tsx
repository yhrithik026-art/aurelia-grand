import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { HERO_IMAGE } from '../../data/site';

/** Full-viewport cinematic hero. */
export function Hero() {
  return (
    <section className="relative flex h-[100svh] min-h-[620px] items-center justify-center overflow-hidden bg-charcoal text-center text-ivory">
      {/* Backdrop */}
      <div className="absolute inset-0 animate-kenburns">
        <img
          src={HERO_IMAGE}
          alt="The pool and palms of the fictional Aurelia Grand hotel at dusk"
          className="h-full w-full object-cover"
          decoding="async"
        />
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/30 to-charcoal/70"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="container-lux relative flex flex-col items-center px-5 pt-20">
        <p className="eyebrow text-gold-light">Aurelia Grand · Five-Star Boutique Hotel</p>
        <h1 className="mt-6 max-w-4xl font-serif text-[clamp(2.9rem,7.5vw,5.75rem)] font-light leading-[1.02]">
          An Experience Beyond{' '}
          <em className="font-light italic text-gold-light">Ordinary.</em>
        </h1>
        <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-ivory/85 md:text-base">
          Perched above a quiet crescent of the Mediterranean, Aurelia Grand is a
          54-suite house of quiet theatre — century-old arches, a dedicated butler
          for every suite, and the sea at every window.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Button to="/rooms" size="lg" ariaLabel="Explore rooms and suites">
            Explore Rooms
            <ArrowRight size={15} strokeWidth={1.5} />
          </Button>
          <Button to="/booking" variant="outline-light" size="lg">
            Book Your Stay
          </Button>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#availability"
        aria-label="Scroll to availability search"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-ivory/70 transition-colors hover:text-gold"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <svg width="14" height="26" viewBox="0 0 14 26" fill="none" aria-hidden="true" className="animate-bounceSoft">
          <path d="M7 1v22M2 18l5 5 5-5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </a>
    </section>
  );
}
