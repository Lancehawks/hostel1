import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Gallery from '@/components/Gallery';

export const metadata = {
  title: "Gallery - KotaStay",
  description: "View photos of our hostel facilities, rooms, dining area, study rooms, and recreational spaces at KotaStay.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <div className="pt-24 pb-12 bg-gradient-to-br from-indigo-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Photo Gallery
          </h1>
          <p className="text-xl text-indigo-100 max-w-3xl mx-auto">
            Take a virtual tour of our facilities and accommodation
          </p>
        </div>
      </div>
      <Gallery />
      <Footer />
    </div>
  );
}
