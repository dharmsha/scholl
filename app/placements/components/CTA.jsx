// app/placements/components/CTA.jsx
export default function CTA() {
  return (
    <section className="py-20 px-4 md:px-8 bg-gradient-to-r from-green-900 to-emerald-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your <span className="text-yellow-300">Success Journey</span>?
          </h2>
          <p className="text-xl mb-10 text-green-100 max-w-3xl mx-auto">
            Join hundreds of successful students who have transformed their careers with our placement assistance.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a 
              href="/contact" 
              className="px-10 py-5 bg-yellow-500 text-green-900 font-bold rounded-full hover:bg-yellow-400 transition-all transform hover:scale-105 shadow-2xl text-lg flex items-center"
            >
              <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
              </svg>
              Get Placement Assistance
            </a>
            
            <a 
              href="tel:+919876543210" 
              className="px-10 py-5 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-green-900 transition-all text-lg flex items-center"
            >
              <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
              Call Placement Cell
            </a>
          </div>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-lg">Placement Support</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-lg">Active Recruiters</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-lg">Students Placed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}