import Hero from '@/components/Hero';
import FeaturesPreview from '@/components/FeaturesPreview';
import RoomsPreview from '@/components/RoomsPreview';
import WhyChooseUs from '@/components/WhyChooseUs';
import CTASection from '@/components/CTASection';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <WhyChooseUs />
      <FeaturesPreview />
      <RoomsPreview />
      <CTASection />
      <Footer />
    </div>
  );
}
