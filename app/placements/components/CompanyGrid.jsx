// app/placements/components/CompanyGrid.jsx
export default function CompanyGrid({ activeFilter, setActiveFilter }) {
  const companies = [
    { name: "Google", logo: "G", type: "tech", tier: "dream" },
    { name: "Microsoft", logo: "M", type: "tech", tier: "dream" },
    { name: "Amazon", logo: "A", type: "tech", tier: "dream" },
    { name: "Meta", logo: "f", type: "tech", tier: "dream" },
    { name: "Apple", logo: "", type: "tech", tier: "dream" },
    { name: "Goldman Sachs", logo: "GS", type: "finance", tier: "super" },
    { name: "McKinsey", logo: "M", type: "consulting", tier: "super" },
    { name: "Boston Consulting", logo: "BCG", type: "consulting", tier: "super" },
    { name: "Adobe", logo: "Ad", type: "tech", tier: "super" },
    { name: "Intel", logo: "i", type: "tech", tier: "super" },
    { name: "JP Morgan", logo: "JPM", type: "finance", tier: "regular" },
    { name: "Deloitte", logo: "D", type: "consulting", tier: "regular" },
    { name: "Infosys", logo: "Infy", type: "tech", tier: "regular" },
    { name: "TCS", logo: "TCS", type: "tech", tier: "regular" },
    { name: "Wipro", logo: "W", type: "tech", tier: "regular" },
  ];

  const filters = [
    { id: 'all', label: 'All Companies' },
    { id: 'tech', label: 'Technology' },
    { id: 'finance', label: 'Finance' },
    { id: 'consulting', label: 'Consulting' },
    { id: 'dream', label: 'Dream Companies' },
  ];

  const getTierColor = (tier) => {
    switch(tier) {
      case 'dream': return 'from-purple-500 to-pink-500';
      case 'super': return 'from-blue-500 to-cyan-500';
      default: return 'from-green-500 to-emerald-500';
    }
  };

  const filteredCompanies = activeFilter === 'all' 
    ? companies 
    : activeFilter === 'dream' 
      ? companies.filter(c => c.tier === 'dream')
      : companies.filter(c => c.type === activeFilter);

  return (
    <section className="py-16 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Recruiting Partners</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Top companies from across industries that trust and recruit our students
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${activeFilter === filter.id 
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 border border-gray-300 hover:border-green-500 hover:text-green-700'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Company grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {filteredCompanies.map((company, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center"
            >
              <div className={`w-16 h-16 rounded-2xl mx-auto mb-4 bg-gradient-to-r ${getTierColor(company.tier)} flex items-center justify-center text-white text-2xl font-bold`}>
                {company.logo}
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{company.name}</h3>
              
              <div className="flex items-center justify-center space-x-2">
                <span className={`text-xs px-3 py-1 rounded-full ${company.tier === 'dream' ? 'bg-purple-100 text-purple-800' : company.tier === 'super' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                  {company.tier === 'dream' ? 'Dream' : company.tier === 'super' ? 'Super Dream' : 'Regular'}
                </span>
                <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-800">
                  {company.type}
                </span>
              </div>

              {/* Hover stats */}
              <div className="mt-4 pt-4 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="text-xs text-gray-600">
                  <div className="flex justify-between mb-1">
                    <span>Offers</span>
                    <span className="font-bold">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg. Package</span>
                    <span className="font-bold">₹32L</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center text-green-600 font-medium">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
            </svg>
            And 135+ more companies
          </div>
        </div>
      </div>
    </section>
  );
}