// app/components/HeroSection.jsx
export default function HeroSection() {
  return (
    <section className="relative pt-20 pb-32 px-4 md:px-8 overflow-hidden bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Your Dream College <span className="text-yellow-300">Admission</span> Starts Here
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Expert counseling and guidance to help you secure admission in top universities worldwide. Personalized strategies for your success.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#inquiry" 
                className="px-8 py-4 bg-yellow-500 text-blue-900 font-bold rounded-full hover:bg-yellow-400 transition-all transform hover:scale-105 shadow-lg"
              >
                Free Consultation
              </a>
              <a 
                href="#process" 
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-blue-900 transition-all"
              >
                How It Works
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-2xl">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-500 rounded-full mb-4">
                  <svg className="w-10 h-10 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14v6m0 0v6m0-6h6m-6 0H6"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">98% Success Rate</h3>
                <p className="text-blue-200">in top 100 university admissions</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold">500+</div>
                  <div className="text-sm">Students Guided</div>
                </div>
                <div className="bg-white/10 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold">50+</div>
                  <div className="text-sm">Countries</div>
                </div>
                <div className="bg-white/10 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold">100+</div>
                  <div className="text-sm">Partner Universities</div>
                </div>
                <div className="bg-white/10 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-sm">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}