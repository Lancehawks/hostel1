import Link from 'next/link';

export default function RoomsPreview() {
  const rooms = [
    {
      title: "Single Occupancy",
      price: "₹8,500",
      image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=2070&auto=format&fit=crop",
      features: ["Private room", "Attached bathroom", "AC facility", "Individual storage"]
    },
    {
      title: "Double Sharing",
      price: "₹6,500",
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=2071&auto=format&fit=crop",
      features: ["Comfortable twin beds", "Shared facilities", "Individual study desk", "Spacious layout"],
      popular: true
    },
    {
      title: "Triple Sharing",
      price: "₹5,000",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
      features: ["Budget-friendly", "Three study tables", "Adequate storage", "Well-ventilated"]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Accommodation Options
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the room type that best fits your comfort and budget needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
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

              <div className="relative h-48 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{room.title}</h3>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-indigo-600">{room.price}</div>
                    <div className="text-xs text-gray-500">per month</div>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {room.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center text-sm">
                      <svg
                        className="w-4 h-4 text-green-500 mr-2 flex-shrink-0"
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
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/rooms"
            className="inline-block bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-indigo-700 transition-colors duration-200 shadow-lg hover:shadow-xl mr-4 mb-4"
          >
            View All Rooms
          </Link>
          <a
            href="https://wa.me/918485897427?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20room%20availability%20at%20KotaStay"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-600 transition-colors duration-200 shadow-lg hover:shadow-xl mb-4"
          >
            Book on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
