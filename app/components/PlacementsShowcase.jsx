// app/components/PlacementsShowcase.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function PlacementsShowcase() {
  const [activeFilter, setActiveFilter] = useState('all');

  const topPlacements = [
    {
      id: 1,
      name: "Rahul Sharma",
      program: "Computer Science",
      company: "Google",
      package: "₹42 LPA",
      tier: "dream"
    },
    {
      id: 2,
      name: "Priya Patel",
      program: "MBA Finance",
      company: "Goldman Sachs",
      package: "₹38 LPA",
      tier: "dream"
    },
    {
      id: 3,
      name: "Arjun Mehta",
      program: "Electrical Engineering",
      company: "Microsoft",
      package: "₹35 LPA",
      tier: "dream"
    },
    {
      id: 4,
      name: "Sneha Reddy",
      program: "Data Science",
      company: "Amazon",
      package: "₹34 LPA",
      tier: "dream"
    }
  ];

  const placementStats = [
    { value: "₹28.5L", label: "Average Package" },
    { value: "₹65L", label: "Highest Package" },
    { value: "96%", label: "Placement Rate" },
    { value: "150+", label: "Companies" }
  ];

  const topCompanies = [
    { name: "Google", logo: "G", offers: 12 },
    { name: "Microsoft", logo: "M", offers: 15 },
    { name: "Amazon", logo: "A", offers: 18 },
    { name: "Goldman Sachs", logo: "GS", offers: 8 },
    { name: "McKinsey", logo: "M", offers: 6 },
    { name: "Adobe", logo: "Ad", offers: 10 }
  ];

  return (
    <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Student <span className="text-green-600">Placements</span> & Success
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Our students securing exceptional placements at top companies worldwide
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {placementStats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-gray-600 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Top Placements */}
          <div>
            <div className="bg-white rounded-3xl border border-gray-200 shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6">
                <h3 className="text-xl font-bold text-white">Top Placements 2024</h3>
                <p className="text-green-100">Dream offers secured by our students</p>
              </div>
              
              <div className="p-6">
                {topPlacements.map((student) => (
                  <div key={student.id} className="flex items-center p-4 hover:bg-gray-50 rounded-xl transition-colors mb-3 last:mb-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold mr-4">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-bold text-gray-900">{student.name}</h4>
                          <p className="text-sm text-gray-600">{student.program}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">{student.package}</div>
                          <p className="text-sm text-gray-600">{student.company}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="px-6 pb-6">
                <Link 
                  href="/placements" 
                  className="block w-full text-center py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all"
                >
                  View All Placements →
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column - Top Companies & CTA */}
          <div className="space-y-8">
            {/* Top Companies */}
            <div className="bg-white rounded-3xl border border-gray-200 shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Top Recruiting Companies</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {topCompanies.map((company, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-4 text-center hover:bg-green-50 transition-colors group cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-3 flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform">
                      {company.logo}
                    </div>
                    <div className="font-medium text-gray-900">{company.name}</div>
                    <div className="text-sm text-gray-600">{company.offers} offers</div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 text-center">
                <div className="inline-flex items-center text-green-600 font-medium">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  135+ more recruiting partners
                </div>
              </div>
            </div>

            {/* Placement CTA */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-3xl p-8 text-white">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mr-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Placement Assistance</h3>
                  <p className="text-green-100">Get expert guidance for your career</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-yellow-300 mr-3" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  <span>Resume building & optimization</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-yellow-300 mr-3" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  <span>Mock interviews & GD preparation</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-yellow-300 mr-3" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  <span>Company-specific preparation</span>
                </div>
              </div>
              
              <div className="mt-8">
                <Link 
                  href="/placements" 
                  className="block w-full text-center py-3 bg-white text-green-700 font-bold rounded-xl hover:bg-gray-100 transition-all"
                >
                  Explore Placement Opportunities
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Quick Stats */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-3xl p-8 border border-blue-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-700">Students Placed</div>
              <div className="text-sm text-gray-600 mt-1">in last 3 years</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">₹250Cr+</div>
              <div className="text-gray-700">Total Package Value</div>
              <div className="text-sm text-gray-600 mt-1">combined offers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">85%</div>
              <div className="text-gray-700">Dream Offers</div>
              <div className="text-sm text-gray-600 mt-1">in top companies</div>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Want to be part of our success stories?{' '}
              <Link href="/contact" className="text-blue-600 font-medium hover:text-blue-800">
                Contact our placement cell →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}