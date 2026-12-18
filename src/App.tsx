import { Route, Routes } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout';
import HomePage from './pages/HomePage';
import RoomDetailPage from './pages/RoomDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import ComingSoonPage from './pages/ComingSoonPage';
import { IMAGES } from './data/images';

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/rooms"
          element={
            <ComingSoonPage
              eyebrow="Accommodation"
              title="Rooms & Suites"
              subtitle="Individually designed rooms and suites, each a quiet study in light, linen and calm. This page is crafted in Phase 4."
              imageId={IMAGES.roomHero}
            />
          }
        />
        <Route path="/rooms/:slug" element={<RoomDetailPage />} />
        <Route
          path="/dining"
          element={
            <ComingSoonPage
              eyebrow="Gastronomy"
              title="Dining & Restaurant"
              subtitle="Three venues, one philosophy — produce-led cooking served with quiet ceremony. This page is crafted in Phase 5."
              imageId={IMAGES.diningHero}
            />
          }
        />
        <Route
          path="/experiences"
          element={
            <ComingSoonPage
              eyebrow="The Hotel"
              title="Experiences & Amenities"
              subtitle="Curated moments from dawn spa rituals to dusk at sea. This page is crafted in Phase 5."
              imageId={IMAGES.spaHero}
            />
          }
        />
        <Route
          path="/gallery"
          element={
            <ComingSoonPage
              eyebrow="Visual Journal"
              title="Gallery"
              subtitle="A portfolio of the house — its light, its textures, its theatre. This page is crafted in Phase 5."
              imageId={IMAGES.resortHero}
            />
          }
        />
        <Route
          path="/booking"
          element={
            <ComingSoonPage
              eyebrow="Reservations"
              title="Booking"
              subtitle="The full demonstration booking flow — dates, guests and confirmation — arrives in Phase 6. No real reservations are ever made."
              imageId={IMAGES.poolHero}
            />
          }
        />
        <Route
          path="/contact"
          element={
            <ComingSoonPage
              eyebrow="Concierge"
              title="Contact"
              subtitle="Our concierge desk awaits. The validated contact form arrives in Phase 7."
              imageId={IMAGES.hotelHero}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
