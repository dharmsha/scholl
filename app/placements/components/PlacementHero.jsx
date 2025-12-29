// app/placements/components/PlacementHero.jsx
export default function PlacementHero() {
  return (
    <section className="relative pt-24 pb-32 px-4 md:px-8 overflow-hidden bg-gradient-to-r from-green-900 to-emerald-900 text-white">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
              <span className="text-sm">Placement Success Stories</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Where <span className="text-yellow-300">Dreams</span> Meet <span className="text-yellow-300">Destiny</span>
            </h1>
            
            <p className="text-xl mb-8 text-green-100">
              Celebrating our students' remarkable placement achievements at top companies worldwide. 
              See how our graduates are building successful careers.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href="#placements" 
                className="px-8 py-4 bg-yellow-500 text-green-900 font-bold rounded-full hover:bg-yellow-400 transition-all transform hover:scale-105 shadow-lg flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
                Explore Placements
              </a>
              <a 
                href="#stories" 
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-green-900 transition-all flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
                Success Stories
              </a>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-2xl">
              {/* Trophy animation */}
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                <div className="w-14 h-14 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
                  </svg>
                </div>
              </div>
              
              <div className="text-center mb-8 mt-4">
                <h3 className="text-2xl font-bold mb-2">Top Placement of 2024</h3>
                <p className="text-green-200">₹42 LPA Package at Google</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold">₹28.5L</div>
                  <div className="text-sm">Average Package</div>
                </div>
                <div className="bg-white/10 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold">₹65L</div>
                  <div className="text-sm">Highest Package</div>
                </div>
                <div className="bg-white/10 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold">96%</div>
                  <div className="text-sm">Placement Rate</div>
                </div>
                <div className="bg-white/10 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold">150+</div>
                  <div className="text-sm">Companies Visited</div>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-white/20">
                <div className="flex items-center justify-center">
                  <div className="flex -space-x-2">
                    {[1,2,3,4,5].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-emerald-600 border-2 border-white flex items-center justify-center text-xs font-bold">
                        {i === 5 ? '50+' : `S${i}`}
                      </div>
                    ))}
                  </div>
                  <span className="ml-3 text-green-200">Students Placed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}