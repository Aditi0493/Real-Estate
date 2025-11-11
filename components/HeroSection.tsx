'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  const handleButtonClick = (e: React.MouseEvent<HTMLAnchorElement>, action: string) => {
    try {
      console.log(`Button clicked: ${action}`);
    } catch (error) {
      console.warn('Button click error:', error);
      alert(`Warning: Unable to ${action.toLowerCase()}. Please try again.`);
    }
  };

  return (
    <section className="relative h-[600px] md:h-[700px] flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/main-home.png"
          alt="Real Estate Background"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          Find Your Dream Property with Confidence
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">
          Trusted Real Estate Partner in Residential, Commercial, and Agricultural Properties
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/properties"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            onClick={(e) => handleButtonClick(e, 'Explore Properties')}
          >
            Explore Properties
          </Link>
          <Link
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            onClick={(e) => handleButtonClick(e, 'Contact Us')}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

