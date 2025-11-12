export default function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      course: "JEE Aspirant",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
      rating: 5,
      text: "The best hostel in Kota! The environment is perfect for studies, and the staff is very supportive. The food quality is excellent, and all amenities are top-notch."
    },
    {
      name: "Priya Patel",
      course: "NEET Aspirant",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
      rating: 5,
      text: "I felt at home from day one. The hostel is very clean, secure, and the study room facility helped me maintain my focus. Highly recommended for serious students!"
    },
    {
      name: "Amit Kumar",
      course: "JEE Advanced Student",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
      rating: 5,
      text: "Great infrastructure and peaceful environment. The WiFi speed is excellent for online classes. The management is very understanding and always ready to help."
    },
    {
      name: "Sneha Singh",
      course: "Medical Student",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
      rating: 5,
      text: "As a parent, I was worried about my daughter's safety and comfort. This hostel exceeded all expectations with 24/7 security and caring staff. Thank you!"
    },
    {
      name: "Arjun Verma",
      course: "Engineering Aspirant",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
      rating: 5,
      text: "The facilities are world-class and the food is homely. Made great friends here and the competitive environment motivates me to study harder every day."
    },
    {
      name: "Kavya Reddy",
      course: "NEET Preparation",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
      rating: 5,
      text: "Best decision I made was choosing this hostel. The peaceful atmosphere, quality food, and excellent maintenance make it worth every penny. Highly satisfied!"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real experiences from students who call KotaStay their home
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4 ring-4 ring-white"
                />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600">{testimonial.course}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed italic">
                &quot;{testimonial.text}&quot;
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-indigo-600 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Join 500+ Happy Students
          </h3>
          <p className="text-xl text-indigo-100 mb-6">
            Experience the best hostel life in Kota
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
          >
            Book Your Room Today
          </a>
        </div>
      </div>
    </section>
  );
}
