// app/components/Navbar.jsx
'use client';

import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <span className="ml-3 text-2xl font-bold text-gray-900">EduAdmit<span className="text-blue-600">Pro</span></span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition">Home</a>
            <a href="#process" className="text-gray-700 hover:text-blue-600 font-medium transition">Process</a>
            <a href="#services" className="text-gray-700 hover:text-blue-600 font-medium transition">Services</a>
            <a href="#testimonials" className="text-gray-700 hover:text-blue-600 font-medium transition">Success Stories</a>
            <a 
              href="#inquiry" 
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-full hover:from-blue-700 hover:to-purple-700 transition-all shadow-md"
            >
              Free Consultation
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              <svg className={`${isOpen ? 'hidden' : 'block'} h-6 w-6`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg className={`${isOpen ? 'block' : 'hidden'} h-6 w-6`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`${isOpen ? 'block' : 'hidden'} md:hidden pb-4`}>
          <div className="flex flex-col space-y-4">
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition" onClick={() => setIsOpen(false)}>Home</a>
            <a href="#process" className="text-gray-700 hover:text-blue-600 font-medium transition" onClick={() => setIsOpen(false)}>Process</a>
            <a href="#services" className="text-gray-700 hover:text-blue-600 font-medium transition" onClick={() => setIsOpen(false)}>Services</a>
            <a href="#testimonials" className="text-gray-700 hover:text-blue-600 font-medium transition" onClick={() => setIsOpen(false)}>Success Stories</a>
            <a 
              href="#inquiry" 
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-full hover:from-blue-700 hover:to-purple-700 transition-all text-center shadow-md"
              onClick={() => setIsOpen(false)}
            >
              Free Consultation
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}