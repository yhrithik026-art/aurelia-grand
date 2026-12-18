import { Hero } from '../components/sections/Hero';
import { AvailabilityBar } from '../components/sections/AvailabilityBar';
import { FeaturedRooms } from '../components/sections/FeaturedRooms';
import { AboutHotel } from '../components/sections/AboutHotel';
import { DiningTeaser } from '../components/sections/DiningTeaser';
import { AmenitiesGrid } from '../components/sections/AmenitiesGrid';
import { GalleryTeaser } from '../components/sections/GalleryTeaser';
import { Testimonials } from '../components/sections/Testimonials';
import { BookingCTA } from '../components/sections/BookingCTA';

/** Homepage — the full editorial narrative, top to bottom. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <AvailabilityBar />
      <FeaturedRooms />
      <AboutHotel />
      <DiningTeaser />
      <AmenitiesGrid />
      <GalleryTeaser />
      <Testimonials />
      <BookingCTA />
    </>
  );
}
