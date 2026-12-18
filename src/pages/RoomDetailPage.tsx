import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BedDouble, Eye, Maximize, Users } from 'lucide-react';
import { getRoomBySlug } from '../data/rooms';
import { SmartImage } from '../components/ui/SmartImage';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

/** Lightweight room detail (full version in Phase 4). */
export default function RoomDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const room = getRoomBySlug(slug);

  if (!room) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="font-serif text-4xl font-light">Suite not found</h1>
          <p className="mt-4 text-sm text-charcoal/60">This address in the house doesn't exist.</p>
          <div className="mt-8">
            <Button to="/rooms" variant="outline-dark">All Rooms &amp; Suites</Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-28 lg:pt-32">
      <div className="container-lux">
        <Link
          to="/rooms"
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/55 transition-colors hover:text-gold-dark"
        >
          <ArrowLeft size={14} strokeWidth={1.5} /> All Rooms &amp; Suites
        </Link>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Badge>{room.category}</Badge>
            <h1 className="mt-4 font-serif text-5xl font-light leading-none md:text-6xl">{room.name}</h1>
            <p className="mt-4 max-w-xl text-sm italic leading-relaxed text-charcoal/60">{room.tagline}</p>
          </div>
          <p className="text-sm text-charcoal/60">
            From <span className="font-serif text-3xl text-gold-dark">${room.pricePerNight.toLocaleString('en-US')}</span> / night
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden">
            <SmartImage src={room.images[0]} alt={room.name} eager />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {room.images.slice(1, 3).map((src) => (
              <div key={src} className="aspect-[4/3] overflow-hidden">
                <SmartImage src={src} alt={`${room.name} interior`} />
              </div>
            ))}
            <div className="col-span-2 flex flex-wrap gap-x-8 gap-y-2 border-t border-charcoal/10 pt-5 text-xs text-charcoal/60">
              <span className="flex items-center gap-1.5"><Maximize size={13} className="text-gold-dark" /> {room.sizeSqm} m²</span>
              <span className="flex items-center gap-1.5"><Users size={13} className="text-gold-dark" /> Up to {room.guests} guests</span>
              <span className="flex items-center gap-1.5"><BedDouble size={13} className="text-gold-dark" /> {room.bed}</span>
              <span className="flex items-center gap-1.5"><Eye size={13} className="text-gold-dark" /> {room.view} view</span>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-12 pb-20 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="max-w-2xl leading-relaxed text-charcoal/70">{room.longDescription}</p>
            <h2 className="mt-10 font-serif text-2xl font-light">In this suite</h2>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {room.amenities.map((a) => (
                <li key={a} className="border border-charcoal/15 bg-white px-4 py-2 text-xs tracking-wide text-charcoal/70">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit bg-white p-8 shadow-card">
            <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-charcoal/50">Reserve this suite</p>
            <p className="mt-4 font-serif text-4xl font-light text-gold-dark">
              ${room.pricePerNight.toLocaleString('en-US')}
              <span className="text-sm text-charcoal/50"> / night</span>
            </p>
            <p className="mt-4 text-xs leading-relaxed text-charcoal/55">
              The full demonstration booking flow — dates, guest selection and
              confirmation — arrives in Phase 6. No real reservations are ever made.
            </p>
            <div className="mt-6">
              <Button to="/booking" className="w-full">Go to Booking</Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
