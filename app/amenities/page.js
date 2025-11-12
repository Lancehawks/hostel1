import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AmenitiesHero from '@/components/AmenitiesHero';
import AmenitiesDetailed from '@/components/AmenitiesDetailed';

export const metadata = {
  title: "Amenities & Facilities - KotaStay",
  description: "Explore our world-class amenities including 24/7 security, high-speed WiFi, nutritious meals, study rooms, and more at KotaStay Hostel.",
};

export default function Amenities() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <AmenitiesHero />
      <AmenitiesDetailed />
      <Footer />
    </div>
  );
}
