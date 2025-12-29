// app/placements/components/StatsSection.jsx
export default function StatsSection() {
  const stats = [
    { value: "₹28.5 LPA", label: "Average Package", change: "+12%", trend: "up" },
    { value: "₹65 LPA", label: "Highest Package", change: "+18%", trend: "up" },
    { value: "96%", label: "Placement Rate", change: "+4%", trend: "up" },
    { value: "150+", label: "Recruiting Companies", change: "+25", trend: "up" },
    { value: "85%", label: "Dream Offers", change: "+8%", trend: "up" },
    { value: "₹250Cr+", label: "Total Package", change: "+₹50Cr", trend: "up" }
  ];

  return (
    <section className="py-16 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 flex items-center justify-center">
                {stat.value}
                {stat.trend === 'up' ? (
                  <span className="ml-2 text-green-600 text-sm flex items-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd"></path>
                    </svg>
                    {stat.change}
                  </span>
                ) : (
                  <span className="ml-2 text-red-600 text-sm flex items-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                    {stat.change}
                  </span>
                )}
              </div>
              <div className="text-gray-600 text-sm md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}