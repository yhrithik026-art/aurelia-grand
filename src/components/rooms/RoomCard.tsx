import { Link } from 'react-router-dom';
import { ArrowRight, BedDouble, Maximize, Users } from 'lucide-react';
import type { Room } from '../../types';
import { SmartImage } from '../ui/SmartImage';

interface RoomCardProps {
  room: Room;
  /** Stagger delay for reveal animation, in ms. */
  delay?: number;
}

/** Signature room card used on the homepage & rooms page. */
export function RoomCard({ room, delay = 0 }: RoomCardProps) {
  return (
    <article className="reveal group bg-white shadow-card" style={{ transitionDelay: `${delay}ms` }}>
      <Link
        to={`/rooms/${room.slug}`}
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        aria-label={`${room.name} — from $${room.pricePerNight} per night`}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
            <SmartImage src={room.images[0]} alt={room.name} />
          </div>
          <span className="absolute left-4 top-4 bg-ivory/95 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-dark">
            {room.category}
          </span>
        </div>

        <div className="p-6">
          <h3 className="font-serif text-2xl font-light">{room.name}</h3>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-charcoal/55">
            <span className="flex items-center gap-1.5">
              <Maximize size={13} strokeWidth={1.5} className="text-gold-dark" /> {room.sizeSqm} m²
            </span>
            <span className="flex items-center gap-1.5">
              <Users size={13} strokeWidth={1.5} className="text-gold-dark" /> {room.guests} Guests
            </span>
            <span className="flex items-center gap-1.5">
              <BedDouble size={13} strokeWidth={1.5} className="text-gold-dark" /> {room.bed}
            </span>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-charcoal/10 pt-4">
            <p className="text-xs text-charcoal/55">
              From{' '}
              <span className="font-serif text-xl text-gold-dark">${room.pricePerNight.toLocaleString('en-US')}</span>{' '}
              / night
            </p>
            <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors group-hover:text-gold-dark">
              Discover
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
