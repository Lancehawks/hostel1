export default function AmenitiesDetailed() {
  const amenityCategories = [
    {
      title: "Living & Comfort",
      color: "from-blue-500 to-cyan-500",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      amenities: [
        {
          name: "Fully Furnished Rooms",
          description: "Modern, comfortable rooms equipped with quality beds, study tables, ergonomic chairs, and ample storage space",
          features: ["Quality mattresses", "Study desk & chair", "Wardrobe & storage", "Proper ventilation"]
        },
        {
          name: "AC/Cooler Facilities",
          description: "Climate control options available in all rooms to ensure comfort throughout the year",
          features: ["Individual AC units", "Energy efficient coolers", "Temperature control", "Regular maintenance"]
        },
        {
          name: "Daily Housekeeping",
          description: "Professional cleaning services to maintain spotless and hygienic living spaces",
          features: ["Daily room cleaning", "Linen change", "Deep cleaning weekly", "Sanitization"]
        }
      ]
    },
    {
      title: "Security & Safety",
      color: "from-green-500 to-emerald-500",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      amenities: [
        {
          name: "24/7 Security System",
          description: "Round-the-clock CCTV surveillance and trained security personnel for complete peace of mind",
          features: ["CCTV monitoring", "Trained guards", "Biometric access", "Emergency protocols"]
        },
        {
          name: "Fire Safety Equipment",
          description: "Comprehensive fire safety measures including extinguishers, alarms, and emergency exits",
          features: ["Fire extinguishers", "Smoke detectors", "Emergency exits", "Regular drills"]
        },
        {
          name: "Medical Assistance",
          description: "First aid facilities and tie-ups with nearby hospitals for medical emergencies",
          features: ["First aid kit", "Hospital tie-ups", "Emergency contacts", "Medicine storage"]
        }
      ]
    },
    {
      title: "Study & Learning",
      color: "from-purple-500 to-pink-500",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      amenities: [
        {
          name: "Dedicated Study Rooms",
          description: "Quiet, well-lit study areas designed to maximize concentration and productivity",
          features: ["Silent zones", "Proper lighting", "Comfortable seating", "Individual desks"]
        },
        {
          name: "High-Speed WiFi",
          description: "Reliable, high-speed internet connectivity throughout the premises for seamless online learning",
          features: ["100 Mbps speed", "Full coverage", "24/7 availability", "Backup connection"]
        },
        {
          name: "Power Backup",
          description: "Uninterrupted power supply with 100% backup to ensure studies never get disrupted",
          features: ["Full backup", "Instant switch", "Inverter rooms", "No interruption"]
        }
      ]
    },
    {
      title: "Food & Dining",
      color: "from-orange-500 to-red-500",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
        </svg>
      ),
      amenities: [
        {
          name: "Nutritious Meals",
          description: "Hygienic, home-style nutritious meals prepared fresh daily with varied weekly menu",
          features: ["4 meals daily", "Home-style cooking", "Varied menu", "Special diet options"]
        },
        {
          name: "Clean Dining Area",
          description: "Spacious, hygienic dining hall with comfortable seating arrangements",
          features: ["Hygienic kitchen", "Clean tables", "Proper seating", "Tiffin service"]
        }
      ]
    },
    {
      title: "Recreation & Wellness",
      color: "from-indigo-500 to-purple-500",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      amenities: [
        {
          name: "Recreation Room",
          description: "Indoor games and entertainment facilities for stress-free downtime",
          features: ["Indoor games", "TV room", "Common area", "Relaxation zone"]
        },
        {
          name: "Laundry Service",
          description: "Professional laundry and dry cleaning services for your convenience",
          features: ["Washing machines", "Drying area", "Ironing facility", "Affordable rates"]
        }
      ]
    },
    {
      title: "Connectivity & Support",
      color: "from-teal-500 to-cyan-500",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      amenities: [
        {
          name: "Experienced Staff",
          description: "Friendly, experienced staff available 24/7 to assist with your needs and concerns",
          features: ["24/7 availability", "Helpful staff", "Quick response", "Student-friendly"]
        },
        {
          name: "Prime Location",
          description: "Strategically located near major coaching institutes for easy commute",
          features: ["Near coaching", "Good connectivity", "Safe neighborhood", "Market nearby"]
        }
      ]
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Introduction */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need for Success
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our comprehensive range of amenities ensures you can focus entirely on your studies while we take care of everything else
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-16">
          {amenityCategories.map((category, catIndex) => (
            <div key={catIndex} className="relative">
              {/* Category Header */}
              <div className="flex items-center mb-8">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r ${category.color} text-white mr-4`}>
                  {category.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {category.title}
                </h3>
              </div>

              {/* Amenities Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.amenities.map((amenity, amenityIndex) => (
                  <div
                    key={amenityIndex}
                    className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-transparent hover:border-indigo-600"
                  >
                    <h4 className="text-xl font-bold text-gray-900 mb-3">
                      {amenity.name}
                    </h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {amenity.description}
                    </p>
                    <ul className="space-y-2">
                      {amenity.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start text-sm">
                          <svg
                            className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5"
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
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Experience These Amenities Yourself
          </h3>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Schedule a visit to see our world-class facilities in person
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/918485897427?text=Hi%2C%20I%20would%20like%20to%20schedule%20a%20visit%20to%20see%20the%20amenities%20at%20KotaStay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Book a Visit
            </a>
            <a
              href="tel:+918485897427"
              className="inline-flex items-center justify-center gap-2 bg-indigo-800 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-indigo-900 transition-colors shadow-lg"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
