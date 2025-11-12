import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import RoomsHero from '@/components/RoomsHero';
import RoomsDetailed from '@/components/RoomsDetailed';
import RoomsPricing from '@/components/RoomsPricing';

export const metadata = {
  title: "Rooms & Pricing - KotaStay",
  description: "Choose from single, double, or triple occupancy rooms at KotaStay. Affordable pricing with all-inclusive amenities and nutritious meals.",
};

export default function RoomsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <RoomsHero />
      <RoomsDetailed />
      <RoomsPricing />
      <Footer />
    </div>
  );
}
