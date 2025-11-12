export default function RoomsPricing() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Pricing Comparison */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            All prices are all-inclusive with no hidden charges. Compare and choose what works best for you.
          </p>
        </div>

        {/* What's Included */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 md:p-12 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            What's Included in All Room Types
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "🍽️", title: "4 Nutritious Meals", desc: "Breakfast, Lunch, Snacks, Dinner" },
              { icon: "📶", title: "High-Speed WiFi", desc: "Unlimited data throughout premises" },
              { icon: "⚡", title: "100% Power Backup", desc: "Uninterrupted electricity supply" },
              { icon: "🧹", title: "Daily Housekeeping", desc: "Clean rooms and common areas" },
              { icon: "🔒", title: "24/7 Security", desc: "CCTV surveillance & guards" },
              { icon: "📚", title: "Study Room Access", desc: "Quiet zones for studying" },
              { icon: "🧺", title: "Laundry Facility", desc: "Washing & drying available" },
              { icon: "🏥", title: "Medical Support", desc: "First aid & hospital tie-ups" },
              { icon: "💺", title: "Common Areas", desc: "Recreation & TV room" }
            ].map((item, index) => (
              <div key={index} className="flex items-start bg-white rounded-lg p-4 shadow-sm">
                <div className="text-3xl mr-4">{item.icon}</div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Table */}
        <div className="overflow-x-auto mb-12">
          <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
            <thead>
              <tr className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                <th className="px-6 py-4 text-left font-semibold">Feature</th>
                <th className="px-6 py-4 text-center font-semibold">Single<br/><span className="text-lg">₹8,500/mo</span></th>
                <th className="px-6 py-4 text-center font-semibold bg-green-600">Double<br/><span className="text-lg">₹6,500/mo</span></th>
                <th className="px-6 py-4 text-center font-semibold">Triple<br/><span className="text-lg">₹5,000/mo</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { feature: "Private/Shared Space", single: "Private Room", double: "Shared with 1", triple: "Shared with 2" },
                { feature: "Attached Bathroom", single: "✓", double: "Shared", triple: "Shared" },
                { feature: "Study Table & Chair", single: "✓", double: "✓", triple: "✓" },
                { feature: "Storage/Wardrobe", single: "Full", double: "Adequate", triple: "Personal Unit" },
                { feature: "AC/Cooler", single: "AC Included", double: "AC Included", triple: "Cooler (AC Extra)" },
                { feature: "Room Size", single: "120 sq ft", double: "150 sq ft", triple: "180 sq ft" },
                { feature: "Power Backup", single: "✓", double: "✓", triple: "✓" },
                { feature: "WiFi", single: "✓", double: "✓", triple: "✓" },
                { feature: "All Meals", single: "✓", double: "✓", triple: "✓" },
                { feature: "Laundry Access", single: "✓", double: "✓", triple: "✓" }
              ].map((row, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-6 py-4 font-medium text-gray-900">{row.feature}</td>
                  <td className="px-6 py-4 text-center text-gray-700">{row.single}</td>
                  <td className="px-6 py-4 text-center text-gray-700 bg-green-50">{row.double}</td>
                  <td className="px-6 py-4 text-center text-gray-700">{row.triple}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Payment & Policies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl p-8 shadow-md border-t-4 border-indigo-600">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Payment Terms</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                One month advance payment required
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Refundable security deposit (equal to one month rent)
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Payment via bank transfer, UPI, or cash
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Monthly rent due on 1st of each month
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Flexible payment plans available for annual bookings
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-md border-t-4 border-purple-600">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Policies & Terms</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-indigo-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Minimum stay period: 3 months
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-indigo-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                30-day notice period for vacating
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-indigo-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                No additional charges for electricity & water
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-indigo-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Room transfer subject to availability
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-indigo-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Annual discount available (contact for details)
              </li>
            </ul>
          </div>
        </div>

        {/* Final CTA */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Book Your Room?
          </h3>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Limited rooms available! Contact us now to secure your spot for the upcoming session
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/918485897427?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room%20at%20KotaStay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Book on WhatsApp
            </a>
            <a
              href="tel:+918485897427"
              className="inline-flex items-center justify-center gap-2 bg-indigo-800 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-indigo-900 transition-colors shadow-lg"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call +91 8485897427
            </a>
          </div>

          <p className="text-indigo-200 mt-6 text-sm">
            Have questions? We're here to help! Contact us anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
