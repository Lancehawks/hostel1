import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ContactInfo from '@/components/ContactInfo';

export const metadata = {
  title: "Contact Us - KotaStay",
  description: "Get in touch with KotaStay for room bookings, inquiries, or to schedule a visit. Call us at 8485897427 or email business@lancehawks.com",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <div className="pt-24 pb-12 bg-gradient-to-br from-indigo-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-indigo-100 max-w-3xl mx-auto">
            We&apos;re here to answer your questions and help you find your perfect home in Kota
          </p>
        </div>
      </div>
      <ContactInfo />
      <Footer />
    </div>
  );
}
