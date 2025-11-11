'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleButtonClick = (e: React.MouseEvent<HTMLAnchorElement>, action: string) => {
    try {
      // Navigation will happen automatically via Next.js Link
      console.log(`Navigating to: ${action}`);
    } catch (error) {
      console.warn('Navigation error:', error);
      alert(`Warning: Unable to navigate to ${action}. Please try again.`);
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/assets/Logo_Kanti Real State Solutions.png"
              alt="Kanti Real Estate Solutions"
              width={200}
              height={60}
              className="h-12 w-auto"
              unoptimized
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-blue-600 transition-colors"
              onClick={(e) => handleButtonClick(e, 'Home')}
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-blue-600 transition-colors"
              onClick={(e) => handleButtonClick(e, 'About Us')}
            >
              About Us
            </Link>
            <Link
              href="/services"
              className="text-gray-700 hover:text-blue-600 transition-colors"
              onClick={(e) => handleButtonClick(e, 'Services')}
            >
              Services
            </Link>
            <Link
              href="/properties"
              className="text-gray-700 hover:text-blue-600 transition-colors"
              onClick={(e) => handleButtonClick(e, 'Properties')}
            >
              Properties
            </Link>
            <Link
              href="/gallery"
              className="text-gray-700 hover:text-blue-600 transition-colors"
              onClick={(e) => handleButtonClick(e, 'Gallery')}
            >
              Gallery
            </Link>
            <Link
              href="/testimonials"
              className="text-gray-700 hover:text-blue-600 transition-colors"
              onClick={(e) => handleButtonClick(e, 'Testimonials')}
            >
              Testimonials
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-blue-600 transition-colors"
              onClick={(e) => handleButtonClick(e, 'Contact Us')}
            >
              Contact Us
            </Link>
            <Link
              href="/contact"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              onClick={(e) => {
                handleButtonClick(e, 'Enquire Now');
                console.log('Enquire Now button clicked');
              }}
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={() => {
              try {
                setIsOpen(!isOpen);
              } catch (error) {
                console.warn('Menu toggle error:', error);
                alert('Warning: Unable to toggle menu. Please refresh the page.');
              }
            }}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link
              href="/"
              className="block text-gray-700 hover:text-blue-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block text-gray-700 hover:text-blue-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/services"
              className="block text-gray-700 hover:text-blue-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/properties"
              className="block text-gray-700 hover:text-blue-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Properties
            </Link>
            <Link
              href="/gallery"
              className="block text-gray-700 hover:text-blue-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Gallery
            </Link>
            <Link
              href="/testimonials"
              className="block text-gray-700 hover:text-blue-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Testimonials
            </Link>
            <Link
              href="/contact"
              className="block text-gray-700 hover:text-blue-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </Link>
            <Link
              href="/contact"
              className="block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center"
              onClick={() => setIsOpen(false)}
            >
              Enquire Now
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

