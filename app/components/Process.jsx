// app/components/Process.jsx
export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Initial Consultation",
      description: "We assess your academic profile, interests, and goals to understand your needs."
    },
    {
      number: "02",
      title: "Profile Evaluation",
      description: "Detailed analysis of your strengths and areas for improvement."
    },
    {
      number: "03",
      title: "University Shortlisting",
      description: "Curated list of universities matching your profile and aspirations."
    },
    {
      number: "04",
      title: "Application Preparation",
      description: "Guidance on essays, recommendations, and all application components."
    },
    {
      number: "05",
      title: "Interview Preparation",
      description: "Mock interviews and coaching to help you ace admission interviews."
    },
    {
      number: "06",
      title: "Post-Admission Support",
      description: "Visa assistance and pre-departure guidance for a smooth transition."
    }
  ];

  return (
    <section id="process" className="py-20 px-4 md:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our 6-Step Admission Process</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A structured, proven approach to maximize your chances of admission success.
          </p>
        </div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-500"></div>
          
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className={`relative flex flex-col lg:flex-row items-center ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Step content */}
                <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'} mb-8 lg:mb-0`}>
                  <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold mb-4">
                      {step.number}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
                
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 lg:left-1/2 lg:-translate-x-1/2 z-10 flex items-center justify-center w-12 h-12 rounded-full bg-white border-4 border-blue-500 shadow-lg">
                  <div className="w-4 h-4 rounded-full bg-blue-500"></div>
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