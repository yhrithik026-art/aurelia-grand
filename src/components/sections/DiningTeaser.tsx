import { Wine } from 'lucide-react';
import { SmartImage } from '../ui/SmartImage';
import { Button } from '../ui/Button';
import { unsplash } from '../../utils/images';

const VENUES = [
  { name: 'Restaurant Aurèle', note: 'Seven-course tasting, Wed – Sun' },
  { name: 'Ciel Rooftop Bar', note: 'Sunset pours, 17:00 – 01:00' },
  { name: 'Salon de Thé', note: 'Patisserie & rare teas, all day' },
];

/** Dark full-bleed dining teaser band. */
export function DiningTeaser() {
  return (
    <section className="bg-charcoal py-20 text-ivory lg:py-28" aria-labelledby="dining-teaser">
      <div className="container-lux grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Copy */}
        <div className="reveal order-2 lg:order-1">
          <p className="eyebrow text-gold-light">Gastronomy</p>
          <h2 id="dining-teaser" className="mt-4 font-serif text-4xl font-light leading-[1.1] md:text-5xl">
            A Table Worth <em className="text-gold-light">the Journey</em>
          </h2>
          <p className="mt-7 leading-relaxed text-ivory/70">
            At Restaurant Aurèle, chef Élise Fontaine cooks the riviera in
            miniature — day-boat fish, citrus from the terraced garden, olive oil
            pressed a village away. Dinner is served by candlelight beneath the
            original 1926 vaulted ceiling.
          </p>

          <ul className="mt-8 space-y-4">
            {VENUES.map((v) => (
              <li key={v.name} className="flex items-center gap-4 border-b border-ivory/10 pb-4">
                <Wine size={16} strokeWidth={1.5} className="shrink-0 text-gold-light" />
                <span className="text-sm tracking-wide">{v.name}</span>
                <span className="ml-auto text-xs italic text-ivory/50">{v.note}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Button to="/dining" variant="outline-light">
              Explore Dining
            </Button>
          </div>
        </div>

        {/* Imagery */}
        <div className="reveal relative order-1 lg:order-2">
          <div className="aspect-[4/3] w-full">
            <SmartImage
              src={unsplash('1466978913421-dad2ebd01d17', 1400)}
              alt="Candlelit fine-dining room at the fictional Restaurant Aurèle"
            />
          </div>
          <div className="absolute -bottom-5 -right-5 hidden h-28 w-28 border-b border-r border-gold lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
