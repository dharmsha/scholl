// app/components/Services.jsx
export default function Services() {
  const services = [
    {
      title: "University Selection",
      description: "Personalized shortlisting based on your profile, preferences, and career goals.",
      icon: "🎯",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Application Strategy",
      description: "Comprehensive planning for essays, recommendations, and deadlines.",
      icon: "📝",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Test Preparation",
      description: "Guidance for SAT, ACT, GRE, GMAT, TOEFL, IELTS with study plans.",
      icon: "📚",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Visa Assistance",
      description: "End-to-end support for visa applications and documentation.",
      icon: "✈️",
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Scholarship Guidance",
      description: "Identifying and applying for scholarships and financial aid.",
      icon: "💰",
      color: "from-yellow-500 to-amber-500"
    },
    {
      title: "Pre-departure Briefing",
      description: "Orientation sessions to prepare you for life abroad.",
      icon: "🌍",
      color: "from-indigo-500 to-blue-500"
    }
  ];

  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Comprehensive Services</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We provide end-to-end admission consulting to ensure you have the best chance at your dream university.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-2xl p-8 border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 bg-gradient-to-r ${service.color} text-white text-2xl`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <a href="#inquiry" className="inline-flex items-center text-blue-600 font-medium group-hover:text-blue-800">
                Learn more
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}