// app/placements/components/SuccessStories.jsx
export default function SuccessStories() {
  const stories = [
    {
      id: 1,
      name: "Rahul's Journey",
      quote: "From a small town to Google India - the placement cell's guidance was instrumental in my success.",
      video: "▶️",
      stats: "42 LPA at Google",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      name: "Priya's Story",
      quote: "Securing an investment banking role at Goldman Sachs seemed impossible until I got the right mentorship.",
      video: "▶️",
      stats: "38 LPA at Goldman Sachs",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      name: "Arjun's Experience",
      quote: "The mock interviews and resume workshops helped me crack Microsoft's tough selection process.",
      video: "▶️",
      stats: "35 LPA at Microsoft",
      color: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <section id="stories" className="py-20 px-4 md:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Hear directly from our placed students about their journey and how our placement cell helped them
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {stories.map((story) => (
            <div key={story.id} className="group relative overflow-hidden rounded-3xl">
              <div className={`absolute inset-0 bg-gradient-to-r ${story.color} opacity-90`}></div>
              <div className="relative z-10 p-8 text-white h-full">
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl mb-4">
                    {story.video}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{story.name}</h3>
                  <p className="text-white/90 mb-6">{story.quote}</p>
                </div>
                
                <div className="mt-auto">
                  <div className="text-xl font-bold mb-2">{story.stats}</div>
                  <button className="w-full py-3 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-colors flex items-center justify-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Watch Success Story
                  </button>
                </div>
              </div>
              
              {/* Animated background elements */}
              <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-white/10 animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-24 h-24 rounded-full bg-white/10 animate-pulse animation-delay-1000"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Our Placement <span className="text-green-600">Success Formula</span>
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mr-4">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Personalized Career Counseling</h4>
                    <p className="text-gray-600 text-sm">One-on-one sessions with industry experts</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mr-4">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Industry-Ready Training</h4>
                    <p className="text-gray-600 text-sm">Regular workshops on latest technologies and soft skills</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mr-4">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Mock Interview Sessions</h4>
                    <p className="text-gray-600 text-sm">Practice with real industry interviewers</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mr-4">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Strong Industry Network</h4>
                    <p className="text-gray-600 text-sm">150+ companies recruiting directly from campus</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 mb-4">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">Placement Guarantee Program</h4>
                  <p className="text-gray-600">For eligible students</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-xl text-center border border-green-100">
                    <div className="text-2xl font-bold text-green-600">96%</div>
                    <div className="text-sm text-gray-600">Placement Rate</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl text-center border border-green-100">
                    <div className="text-2xl font-bold text-green-600">3x</div>
                    <div className="text-sm text-gray-600">Higher than Industry Average</div>
                  </div>
                </div>
              </div>
              
              {/* Floating element */}
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-gradient-to-r from-yellow-400 to-amber-500 flex items-center justify-center text-white shadow-lg animate-bounce">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}