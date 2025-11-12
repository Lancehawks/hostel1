import Hero from '@/components/Hero';
import QuickInfo from '@/components/QuickInfo';
import WhyChooseUs from '@/components/WhyChooseUs';
import FeaturesPreview from '@/components/FeaturesPreview';
import RoomsPreview from '@/components/RoomsPreview';
import BookingProcess from '@/components/BookingProcess';
import Testimonials from '@/components/Testimonials';
import CTASection from '@/components/CTASection';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <QuickInfo />
      <WhyChooseUs />
      <FeaturesPreview />
      <RoomsPreview />
      <BookingProcess />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
}
