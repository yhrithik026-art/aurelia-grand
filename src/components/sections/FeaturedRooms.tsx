import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { RoomCard } from '../rooms/RoomCard';
import { FEATURED_ROOMS } from '../../data/rooms';

/** Featured Rooms & Suites — 3 signature cards. */
export function FeaturedRooms() {
  return (
    <section className="py-20 lg:py-28" aria-labelledby="featured-rooms">
      <div className="container-lux">
        <SectionHeading
          eyebrow="Stay With Us"
          title={
            <span id="featured-rooms">
              Featured Rooms <em className="not-italic text-gold-dark">&amp;</em> Suites
            </span>
          }
          description="Fifty-four rooms and suites, no two alike — each one composed in linen, oak and Mediterranean light."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_ROOMS.map((room, i) => (
            <RoomCard key={room.slug} room={room} delay={i * 120} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <Button to="/rooms" variant="outline-dark">
            View All Rooms &amp; Suites
            <ArrowRight size={15} strokeWidth={1.5} />
          </Button>
        </div>
      </div>
    </section>
  );
}
