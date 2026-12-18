import { SmartImage } from '../ui/SmartImage';
import { Button } from '../ui/Button';
import { unsplash } from '../../utils/images';

const STATS = [
  { value: '54', label: 'Suites & Rooms' },
  { value: '1926', label: 'Est. Heritage' },
  { value: '3', label: 'Dining Venues' },
];

/** About the Hotel — editorial asymmetric split. */
export function AboutHotel() {
  return (
    <section className="overflow-hidden py-20 lg:py-28" aria-labelledby="about-hotel">
      <div className="container-lux grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Imagery */}
        <div className="reveal relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="aspect-[4/5] w-full md:w-5/6">
            <SmartImage
              src={unsplash('1564501049412-61c2a3083791', 1200)}
              alt="The golden-stone façade of the fictional Aurelia Grand at golden hour"
            />
          </div>
          <div className="absolute -bottom-10 right-0 hidden w-1/2 border-8 border-ivory shadow-card md:block">
            <div className="aspect-square">
              <SmartImage
                src={unsplash('1564078516393-cf04bd966897', 800)}
                alt="Marble lobby of the fictional Aurelia Grand"
              />
            </div>
          </div>
          <div className="absolute -left-5 -top-5 hidden h-28 w-28 border-l border-t border-gold md:block" aria-hidden="true" />
        </div>

        {/* Copy */}
        <div className="reveal lg:pl-6">
          <p className="eyebrow">The Hotel</p>
          <h2 id="about-hotel" className="mt-4 font-serif text-4xl font-light leading-[1.1] md:text-5xl">
            A Legacy of Quiet <em className="text-gold-dark">Elegance</em>
          </h2>
          <p className="mt-7 leading-relaxed text-charcoal/70">
            Founded in 1926 as a private seaside villa, Aurelia Grand has spent a
            century perfecting the art of arrival: a marble hall scented with fig
            and cedar, a staircase that turns slowly toward the sea, and a staff
            who greet you by name from your second morning onward.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/70">
            Today the house holds fifty-four individually designed suites, three
            dining venues, a subterranean spa carved into the cliff — and one
            uncompromising idea: that true luxury is the absence of noise.
          </p>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-charcoal/10 pt-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-4xl font-light text-gold-dark md:text-5xl">{s.value}</dd>
                <dd className="mt-1 text-[10px] uppercase tracking-[0.2em] text-charcoal/50">{s.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <Button to="/experiences" variant="outline-dark">
              Discover the Hotel
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
