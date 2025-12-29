// app/placements/components/PlacementProcess.jsx
export default function PlacementProcess() {
  const steps = [
    {
      number: "01",
      title: "Profile Building",
      description: "Resume crafting, LinkedIn optimization, portfolio development",
      icon: "📄"
    },
    {
      number: "02",
      title: "Skill Assessment",
      description: "Technical tests, aptitude evaluation, communication skills",
      icon: "🧠"
    },
    {
      number: "03",
      title: "Training & Workshops",
      description: "Technical training, soft skills, interview preparation",
      icon: "🎯"
    },
    {
      number: "04",
      title: "Company Matching",
      description: "Identifying right companies based on profile and aspirations",
      icon: "🤝"
    },
    {
      number: "05",
      title: "Interview Process",
      description: "Mock interviews, GD preparation, technical rounds",
      icon: "💼"
    },
    {
      number: "06",
      title: "Offer & Onboarding",
      description: "Offer negotiation, joining formalities, relocation support",
      icon: "🎉"
    }
  ];

  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Placement Process</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A structured 6-step approach that ensures every student is industry-ready and placement-ready
          </p>
        </div>

        <div className="relative">
          {/* Process line */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-green-500 via-emerald-500 to-teal-500"></div>
          
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className={`relative flex flex-col lg:flex-row items-center ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Step content */}
                <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'} mb-8 lg:mb-0`}>
                  <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow">
                    <div className="flex items-start mb-6">
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-white text-2xl font-bold mr-4">
                          {step.icon}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-green-600 font-bold mb-1">STEP {step.number}</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-800">Workshops</span>
                      <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-800">One-on-One</span>
                      <span className="text-xs px-3 py-1 rounded-full bg-purple-100 text-purple-800">Assessments</span>
                    </div>
                  </div>
                </div>
                
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 lg:left-1/2 lg:-translate-x-1/2 z-10 flex items-center justify-center w-12 h-12 rounded-full bg-white border-4 border-green-500 shadow-lg">
                  <div className="w-4 h-4 rounded-full bg-green-500"></div>
                </div>
                
                {/* Empty div for alignment */}
                <div className="lg:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}