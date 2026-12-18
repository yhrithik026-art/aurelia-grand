import { SmartImage } from '../ui/SmartImage';
import { Button } from '../ui/Button';
import { BOOKING_CTA_IMAGE, SITE } from '../../data/site';

/** Full-width cinematic booking call-to-action. */
export function BookingCTA() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-28 text-center text-ivory lg:py-40" aria-labelledby="booking-cta">
      <div className="absolute inset-0">
        <SmartImage src={BOOKING_CTA_IMAGE} alt="" />
        <div className="absolute inset-0 bg-charcoal/65" aria-hidden="true" />
      </div>

      <div className="container-lux relative">
        <p className="eyebrow text-gold-light">Reservations</p>
        <h2 id="booking-cta" className="mx-auto mt-5 max-w-2xl font-serif text-4xl font-light leading-[1.1] md:text-6xl">
          Begin Your Story at <em className="text-gold-light">Aurelia Grand</em>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-ivory/80">
          A quiet table at dusk, the spa before breakfast, the terrace after.
          The rest is yours to compose.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button to="/booking" size="lg">
            Check Availability
          </Button>
          <Button to="/contact" variant="outline-light" size="lg">
            Speak to Concierge
          </Button>
        </div>
        <p className="mt-8 text-[11px] text-ivory/50">{SITE.demoNotice}</p>
      </div>
    </section>
  );
}
