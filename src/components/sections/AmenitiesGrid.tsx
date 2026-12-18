import {
  CarFront,
  ConciergeBell,
  Dumbbell,
  Sparkles,
  UtensilsCrossed,
  Waves,
  Wifi,
  Wine,
} from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

const AMENITIES = [
  { icon: Sparkles, title: 'Cliff Spa', note: 'Subterranean hammam & treatment suites' },
  { icon: Waves, title: 'Infinity Pool', note: 'Heated, overlooking the bay' },
  { icon: ConciergeBell, title: 'Private Butler', note: 'Dedicated to every suite' },
  { icon: UtensilsCrossed, title: 'Three Restaurants', note: 'From tasting menus to patisserie' },
  { icon: Wine, title: 'Sommelier Cellar', note: '600 labels from the riviera' },
  { icon: Dumbbell, title: 'Fitness Pavilion', note: '24-hour, sea-view studio' },
  { icon: Wifi, title: 'Seamless Wi-Fi', note: 'Fast, free, everywhere' },
  { icon: CarFront, title: 'Valet & Transfers', note: 'Airport limousine on request' },
];

/** Amenities grid on the soft-beige band. */
export function AmenitiesGrid() {
  return (
    <section className="bg-beige py-20 lg:py-28" aria-labelledby="amenities">
      <div className="container-lux">
        <SectionHeading
          eyebrow="Amenities"
          title={<span id="amenities">Everything You Need, <em className="not-italic text-gold-dark">Nothing You Don't</em></span>}
          description="The essentials of the house, always included with your stay."
        />

        <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {AMENITIES.map(({ icon: Icon, title, note }, i) => (
            <li
              key={title}
              className="reveal bg-ivory p-6 text-center transition-shadow duration-300 hover:shadow-card md:p-8"
              style={{ transitionDelay: `${(i % 4) * 90}ms` }}
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold-dark">
                <Icon size={22} strokeWidth={1.25} />
              </span>
              <h3 className="mt-5 font-serif text-xl font-light">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-charcoal/55">{note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
