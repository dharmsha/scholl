// app/components/Stats.jsx
export default function Stats() {
  const stats = [
    { value: "98%", label: "Admission Success Rate" },
    { value: "500+", label: "Students Guided" },
    { value: "50+", label: "Countries Covered" },
    { value: "100+", label: "Partner Universities" },
    { value: "24/7", label: "Student Support" },
    { value: "₹10Cr+", label: "Scholarships Secured" }
  ];

  return (
    <section className="py-16 px-4 md:px-8 bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-blue-200 text-sm md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}