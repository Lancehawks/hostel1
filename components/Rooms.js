export default function Rooms() {
  const rooms = [
    {
      title: "Single Occupancy",
      price: "₹8,500",
      image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=2070&auto=format&fit=crop",
      features: [
        "Private room with attached bathroom",
        "Study table and chair",
        "Wardrobe and storage",
        "AC/Cooler facility",
        "Individual power backup"
      ]
    },
    {
      title: "Double Sharing",
      price: "₹6,500",
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=2071&auto=format&fit=crop",
      features: [
        "Comfortable twin beds",
        "Shared bathroom",
        "Individual study spaces",
        "Adequate storage for both",
        "Well-ventilated rooms"
      ],
      popular: true
    },
    {
      title: "Triple Sharing",
      price: "₹5,000",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
      features: [
        "Spacious room for three",
        "Three study tables",
        "Shared facilities",
        "Cost-effective option",
        "Great for making friends"
      ]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                room.popular ? 'ring-4 ring-indigo-600 relative' : ''
              }`}
            >
              {room.popular && (
                <div className="absolute top-4 right-4 bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold z-10">
                  Most Popular
                </div>
              )}

              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{room.title}</h3>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-indigo-600">{room.price}</div>
                    <div className="text-sm text-gray-500">per month</div>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {room.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors duration-200 ${
                    room.popular
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Book Now
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            All prices are inclusive of meals, WiFi, and basic amenities
          </p>
          <p className="text-sm text-gray-500">
            * Prices may vary based on room location and additional requirements
          </p>
        </div>
      </div>
    </section>
  );
}
