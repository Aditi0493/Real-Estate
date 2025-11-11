import SectionTitle from '@/components/SectionTitle';
import ServiceCard from '@/components/ServiceCard';
import Link from 'next/link';

export const metadata = {
  title: 'Our Services - Kanti Real Estate Solutions',
  description:
    'Comprehensive real estate services including residential plots, commercial spaces, agricultural land, apartments, and more.',
};

interface Service {
  title: string;
  description: string;
  image: string;
}

const services: Service[] = [
  {
    title: 'Residential Plots & Land',
    description: 'Find the perfect plot for your dream home. Verified residential plots in prime locations with clear titles and legal documentation.',
    image: '/assets/category1.png',
  },
  {
    title: 'Commercial Plots & Business Spaces',
    description: 'Prime commercial locations for your business with high growth potential and verified approvals.',
    image: '/assets/category2.png',
  },
  {
    title: 'Agricultural / Farm Land',
    description: 'Fertile agricultural land selected for soil quality, water access, and farming potential, with verified documentation.',
    image: '/assets/category3.png',
  },
  {
    title: 'Residential Buildings & Independent Houses',
    description: 'Independent houses and residential buildings in prime locations with modern amenities and verified documentation.',
    image: '/assets/category4.png',
  },
  {
    title: 'Rented Buildings & Income-Generating Properties',
    description: 'Investment properties with steady rental income and verified tenant agreements and property condition.',
    image: '/assets/category5.png',
  },
  {
    title: 'Flats & Modern Apartments',
    description: 'Modern apartments in gated communities with security, parking, and verified project approvals.',
    image: '/assets/category6.png',
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Real Estate Services</h1>
          <p className="text-xl text-blue-100">
            Comprehensive solutions for all your property needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Need Help Choosing the Right Service?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Our expert team is here to guide you through every step of your real estate journey.
              Whether you're buying, selling, or investing, we provide personalized advice tailored
              to your needs.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Contact Our Experts
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

