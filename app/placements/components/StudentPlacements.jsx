// app/placements/components/StudentPlacements.jsx
'use client';

import { useState } from 'react';

export default function StudentPlacements({ filter }) {
  const [selectedStudent, setSelectedStudent] = useState(null);

  const placements = [
    {
      id: 1,
      name: "Rahul Sharma",
      photo: "RS",
      program: "Computer Science",
      company: "Google",
      role: "Software Engineer",
      package: "₹42 LPA",
      location: "Bangalore, India",
      year: 2024,
      type: "tech",
      tier: "dream",
      highlights: ["Top Coder", "3 Internships", "Research Paper Published"]
    },
    {
      id: 2,
      name: "Priya Patel",
      photo: "PP",
      program: "MBA Finance",
      company: "Goldman Sachs",
      role: "Investment Banking Analyst",
      package: "₹38 LPA",
      location: "Mumbai, India",
      year: 2024,
      type: "finance",
      tier: "dream",
      highlights: ["CFA Level 2", "Finance Club President", "Case Competition Winner"]
    },
    {
      id: 3,
      name: "Arjun Mehta",
      photo: "AM",
      program: "Electrical Engineering",
      company: "Microsoft",
      role: "Product Manager",
      package: "₹35 LPA",
      location: "Hyderabad, India",
      year: 2024,
      type: "tech",
      tier: "dream",
      highlights: ["Student Council Head", "2 Startups", "Patent Filed"]
    },
    {
      id: 4,
      name: "Sneha Reddy",
      photo: "SR",
      program: "Data Science",
      company: "Amazon",
      role: "Data Scientist",
      package: "₹34 LPA",
      location: "Seattle, USA",
      year: 2024,
      type: "tech",
      tier: "dream",
      highlights: ["Kaggle Expert", "Research Intern at MIT", "3 Publications"]
    },
    {
      id: 5,
      name: "Vikram Singh",
      photo: "VS",
      program: "Mechanical Engineering",
      company: "Tesla",
      role: "Design Engineer",
      package: "₹32 LPA",
      location: "California, USA",
      year: 2024,
      type: "tech",
      tier: "super",
      highlights: ["F1 Student Team Lead", "Intern at BMW", "National Racing Champion"]
    },
    {
      id: 6,
      name: "Ananya Das",
      photo: "AD",
      program: "Business Analytics",
      company: "McKinsey & Company",
      role: "Business Analyst",
      package: "₹30 LPA",
      location: "Delhi, India",
      year: 2024,
      type: "consulting",
      tier: "dream",
      highlights: ["Dean's List", "Debate Champion", "Social Initiative Founder"]
    },
    {
      id: 7,
      name: "Karan Malhotra",
      photo: "KM",
      program: "Civil Engineering",
      company: "Larsen & Toubro",
      role: "Project Engineer",
      package: "₹18 LPA",
      location: "Mumbai, India",
      year: 2024,
      type: "engineering",
      tier: "regular",
      highlights: ["Construction Robotics", "Intern at DRDO", "Bridge Design Award"]
    },
    {
      id: 8,
      name: "Neha Gupta",
      photo: "NG",
      program: "Chemical Engineering",
      company: "Reliance Industries",
      role: "Process Engineer",
      package: "₹16 LPA",
      location: "Gujarat, India",
      year: 2024,
      type: "engineering",
      tier: "regular",
      highlights: ["Green Tech Research", "Published 2 Papers", "Energy Conservation Award"]
    }
  ];

  const filteredPlacements = filter === 'all' 
    ? placements 
    : filter === 'dream' 
      ? placements.filter(p => p.tier === 'dream')
      : placements.filter(p => p.type === filter);

  const getPackageColor = (packageAmount) => {
    const amount = parseInt(packageAmount.replace('₹', '').replace(' LPA', ''));
    if (amount >= 35) return 'text-purple-600';
    if (amount >= 25) return 'text-blue-600';
    return 'text-green-600';
  };

  return (
    <section id="placements" className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Recent Student Placements</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Meet our stars who have secured exceptional placements in top companies worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {filteredPlacements.map((student) => (
            <div 
              key={student.id} 
              className={`bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer ${selectedStudent?.id === student.id ? 'ring-2 ring-green-500' : ''}`}
              onClick={() => setSelectedStudent(selectedStudent?.id === student.id ? null : student)}
            >
              <div className="flex items-start mb-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-white text-xl font-bold mr-4">
                  {student.photo}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{student.name}</h3>
                  <p className="text-sm text-gray-600">{student.program}</p>
                  <div className="flex items-center mt-1">
                    <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800">
                      Class of {student.year}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center mr-2">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{student.company}</div>
                    <div className="text-sm text-gray-600">{student.role}</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center mr-2">
                    <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div className={`text-xl font-bold ${getPackageColor(student.package)}`}>
                    {student.package}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
                {student.highlights.slice(0, 2).map((highlight, idx) => (
                  <span key={idx} className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-800">
                    {highlight}
                  </span>
                ))}
                {student.highlights.length > 2 && (
                  <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-800">
                    +{student.highlights.length - 2} more
                  </span>
                )}
              </div>

              <div className="text-center">
                <button className="text-sm text-green-600 font-medium hover:text-green-800">
                  View Full Profile →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Student Details Modal */}
        {selectedStudent && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-white text-2xl font-bold mr-6">
                      {selectedStudent.photo}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{selectedStudent.name}</h3>
                      <p className="text-gray-600">{selectedStudent.program} • Class of {selectedStudent.year}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedStudent(null)}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6">
                    <h4 className="font-bold text-gray-900 mb-4">Placement Details</h4>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Company</span>
                        <span className="font-bold text-gray-900">{selectedStudent.company}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Role</span>
                        <span className="font-bold text-gray-900">{selectedStudent.role}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Package</span>
                        <span className={`text-2xl font-bold ${getPackageColor(selectedStudent.package)}`}>
                          {selectedStudent.package}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Location</span>
                        <span className="font-bold text-gray-900">{selectedStudent.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Offer Type</span>
                        <span className="font-bold text-gray-900 capitalize">{selectedStudent.tier}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6">
                    <h4 className="font-bold text-gray-900 mb-4">Achievements</h4>
                    <ul className="space-y-2">
                      {selectedStudent.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-center">
                          <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                          </svg>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="text-center">
                  <button className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-full hover:from-green-700 hover:to-emerald-700 transition-all">
                    Download Resume
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="text-center">
          <button className="px-8 py-4 bg-white border-2 border-green-600 text-green-600 font-bold rounded-full hover:bg-green-50 transition-all">
            View All 500+ Placements
          </button>
        </div>
      </div>
    </section>
  );
}