export default function AmenitiesHero() {
  return (
    <section className="relative pt-24 pb-20 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in">
            Premium Amenities & Facilities
          </h1>
          <p className="text-xl md:text-2xl text-indigo-100 max-w-3xl mx-auto mb-12">
            Experience unparalleled comfort with our world-class facilities designed exclusively for students
          </p>

          {/* Feature highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-transform">
              <div className="text-3xl font-bold text-white mb-2">12+</div>
              <div className="text-indigo-100 text-sm">Premium Facilities</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-transform">
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-indigo-100 text-sm">Support & Security</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-transform">
              <div className="text-3xl font-bold text-white mb-2">100%</div>
              <div className="text-indigo-100 text-sm">Power Backup</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-transform">
              <div className="text-3xl font-bold text-white mb-2">5★</div>
              <div className="text-indigo-100 text-sm">Rated Service</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
