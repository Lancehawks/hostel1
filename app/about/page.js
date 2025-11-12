import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AboutHero from '@/components/AboutHero';
import AboutContent from '@/components/AboutContent';
import Testimonials from '@/components/Testimonials';

export const metadata = {
  title: "About Us - KotaStay Premium Student Hostel",
  description: "Learn about KotaStay, the premier student accommodation in Kota dedicated to providing a safe, comfortable, and conducive environment for academic success.",
};

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <AboutHero />
      <AboutContent />
      <Testimonials />
      <Footer />
    </div>
  );
}
