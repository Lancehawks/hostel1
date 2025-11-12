export default function RoomsDetailed() {
  const rooms = [
    {
      title: "Single Occupancy",
      subtitle: "Privacy & Independence",
      price: "₹8,500",
      image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=2070&auto=format&fit=crop",
      badge: "Premium",
      badgeColor: "bg-purple-600",
      description: "Perfect for students who prefer privacy and an independent living space. Get your own room with all modern amenities.",
      features: [
        { name: "Private room with attached bathroom", included: true },
        { name: "Individual study table and ergonomic chair", included: true },
        { name: "Personal wardrobe and storage cabinet", included: true },
        { name: "AC/Cooler facility (climate controlled)", included: true },
        { name: "Individual power backup and UPS", included: true },
        { name: "Window with natural light and ventilation", included: true },
        { name: "Personal Wi-Fi router (optional upgrade)", included: false },
        { name: "Mini refrigerator (optional)", included: false }
      ],
      idealFor: ["Students who value privacy", "Light sleepers", "Those with specific study schedules"],
      roomSize: "120 sq ft"
    },
    {
      title: "Double Sharing",
      subtitle: "Balance of Privacy & Affordability",
      price: "₹6,500",
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=2071&auto=format&fit=crop",
      badge: "Most Popular",
      badgeColor: "bg-green-600",
      popular: true,
      description: "The perfect balance between privacy and affordability. Share your space with a carefully selected roommate while enjoying personal study areas.",
      features: [
        { name: "Spacious room for two students", included: true },
        { name: "Comfortable twin beds with quality mattresses", included: true },
        { name: "Individual study desks and chairs for each", included: true },
        { name: "Shared bathroom with modern fittings", included: true },
        { name: "Adequate storage space for both students", included: true },
        { name: "Well-ventilated with proper lighting", included: true },
        { name: "Shared AC/Cooler facility", included: true },
        { name: "Personal lockers for valuables", included: true }
      ],
      idealFor: ["Budget-conscious students", "Those who prefer some company", "Students who want to make friends"],
      roomSize: "150 sq ft"
    },
    {
      title: "Triple Sharing",
      subtitle: "Affordable & Social",
      price: "₹5,000",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
      badge: "Budget-Friendly",
      badgeColor: "bg-blue-600",
      description: "Most economical option ideal for students who enjoy a social environment and want to build lasting friendships while keeping costs low.",
      features: [
        { name: "Spacious room accommodating three students", included: true },
        { name: "Three separate study tables and chairs", included: true },
        { name: "Shared facilities with modern amenities", included: true },
        { name: "Individual storage units for each student", included: true },
        { name: "Cost-effective pricing without compromising quality", included: true },
        { name: "Great for building study groups", included: true },
        { name: "Cooler facility (AC available at extra cost)", included: true },
        { name: "Shared bathroom with regular cleaning", included: true }
      ],
      idealFor: ["Budget-conscious students", "Social and outgoing personalities", "Students who prefer group study"],
      roomSize: "180 sq ft"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Introduction */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Detailed Room Information
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our thoughtfully designed accommodation options. Each room type is crafted to provide comfort, functionality, and value.
          </p>
        </div>

        {/* Rooms */}
        <div className="space-y-12">
          {rooms.map((room, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl overflow-hidden shadow-xl ${
                room.popular ? 'ring-4 ring-green-500' : ''
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                {/* Image Section */}
                <div className="lg:col-span-2 relative h-64 lg:h-auto">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute top-4 left-4 ${room.badgeColor} text-white px-4 py-2 rounded-full text-sm font-semibold`}>
                    {room.badge}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-lg text-sm">
                    Room Size: {room.roomSize}
                  </div>
                </div>

                {/* Content Section */}
                <div className="lg:col-span-3 p-8">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-3xl font-bold text-gray-900 mb-2">
                        {room.title}
                      </h3>
                      <p className="text-lg text-indigo-600 font-semibold">
                        {room.subtitle}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-indigo-600">{room.price}</div>
                      <div className="text-sm text-gray-500">per month</div>
                      <div className="text-xs text-gray-400 mt-1">all-inclusive</div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {room.description}
                  </p>

                  {/* Features Grid */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Features & Amenities:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {room.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-start">
                          <svg
                            className={`w-5 h-5 ${feature.included ? 'text-green-500' : 'text-gray-400'} mr-2 flex-shrink-0 mt-0.5`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d={feature.included ? "M5 13l4 4L19 7" : "M12 4v16m8-8H4"}
                            />
                          </svg>
                          <span className={`text-sm ${feature.included ? 'text-gray-700' : 'text-gray-500'}`}>
                            {feature.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Ideal For */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Ideal For:</h4>
                    <div className="flex flex-wrap gap-2">
                      {room.idealFor.map((ideal, iIndex) => (
                        <span
                          key={iIndex}
                          className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm"
                        >
                          {ideal}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={`https://wa.me/918485897427?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20the%20${encodeURIComponent(room.title)}%20at%20KotaStay`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors text-center inline-flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      Book on WhatsApp
                    </a>
                    <a
                      href="tel:+918485897427"
                      className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors text-center inline-flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      Call Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
