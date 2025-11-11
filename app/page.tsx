import HeroSection from '@/components/HeroSection';
import SectionTitle from '@/components/SectionTitle';
import ServiceCard from '@/components/ServiceCard';
import PropertyCard from '@/components/PropertyCard';
import TestimonialCard from '@/components/TestimonialCard';
import Link from 'next/link';

interface Service {
  title: string;
  description: string;
  image: string;
}

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  area: string;
  status: string;
  image: string;
  features: string[];
}

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  image: string;
}

// Dummy data
const services: Service[] = [
  {
    title: 'Residential Plots & Land',
    description:
      'Find the perfect plot for your dream home. Verified properties with clear titles and legal documentation.',
    image: '/assets/category1.png',
  },
  {
    title: 'Commercial Plots & Business Spaces',
    description:
      'Prime commercial locations for your business. High-traffic areas with excellent growth potential.',
    image: '/assets/category2.png',
  },
  {
    title: 'Agricultural / Farm Land',
    description:
      'Fertile agricultural land for farming and investment. Verified properties with proper documentation.',
    image: '/assets/category3.png',
  },
  {
    title: 'Residential Buildings & Independent Houses',
    description:
      'Beautiful independent houses and residential buildings in prime locations with modern amenities.',
    image: '/assets/category4.png',
  },
  {
    title: 'Rented Buildings & Income-Generating Properties',
    description:
      'Investment properties with steady rental income. Verified tenants and transparent agreements.',
    image: '/assets/category5.png',
  },
  {
    title: 'Flats & Modern Apartments',
    description:
      'Modern apartments with world-class amenities. Gated communities with security and convenience.',
    image: '/assets/category6.png',
  },
];

const featuredProperties: Property[] = [
  {
    id: 1,
    title: 'Luxury Villa in Prime Location',
    location: 'City Center, Downtown',
    price: '$450,000',
    area: '2,500 sq ft',
    status: 'Available',
    image: '/assets/main-home1.png',
    features: ['3 BHK', '2 Bath', 'Parking'],
  },
  {
    id: 2,
    title: 'Commercial Space for Rent',
    location: 'Business District',
    price: '$2,500/month',
    area: '1,200 sq ft',
    status: 'Available',
    image: '/assets/services-img.png',
    features: ['Ground Floor', 'Parking', 'AC'],
  },
  {
    id: 3,
    title: 'Agricultural Land - 5 Acres',
    location: 'Outskirts, Rural Area',
    price: '$150,000',
    area: '5 Acres',
    status: 'Available',
    image: '/assets/main.png',
    features: ['Fertile Soil', 'Water Access', 'Road Access'],
  },
  {
    id: 4,
    title: 'Modern 2 BHK Apartment',
    location: 'Residential Complex',
    price: '$180,000',
    area: '1,200 sq ft',
    status: 'Available',
    image: '/assets/category66.png',
    features: ['2 BHK', 'Gym', 'Pool'],
  },
];

const testimonials: Testimonial[] = [
  {
    name: 'Rajesh Kumar',
    role: 'Property Buyer',
    quote:
      'Kanti Real Estate Solutions helped us find our dream home. Their transparency and professionalism made the entire process smooth and stress-free.',
    image: '/assets/team1.png',
  },
  {
    name: 'Priya Sharma',
    role: 'Commercial Property Investor',
    quote:
      'Excellent service and verified properties. They guided us through every step and ensured all legal documents were in order. Highly recommended!',
    image: '/assets/team2.png',
  },
  {
    name: 'Amit Patel',
    role: 'Land Investor',
    quote:
      'Found the perfect agricultural land through Kanti. Their team is knowledgeable, trustworthy, and always available to answer questions.',
    image: '/assets/team3.png',
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* About Snapshot */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Your Trusted Real Estate Partner
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              At Kanti Real Estate Solutions, we are committed to providing you with verified,
              legal properties backed by transparent deals and personalized guidance. With years of
              experience in the real estate industry, we have helped hundreds of clients find their
              dream properties and make sound investment decisions.
            </p>
            <Link
              href="/about"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Our Services"
            subtitle="Comprehensive real estate solutions for all your property needs"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Featured Properties"
            subtitle="Explore our handpicked selection of premium properties"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/properties"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              View All Properties
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Why Choose Us"
            subtitle="What makes us the preferred choice for real estate solutions"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Verified & Legal Listings</h3>
              <p className="text-gray-600">
                All properties are thoroughly verified with proper legal documentation and clear
                titles.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Transparent Deals</h3>
              <p className="text-gray-600">
                No hidden charges or surprises. We believe in complete transparency in all our
                transactions.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Personalized Guidance</h3>
              <p className="text-gray-600">
                Our expert team provides personalized guidance tailored to your specific needs and
                budget.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Trusted By Hundreds</h3>
              <p className="text-gray-600">
                Join hundreds of satisfied clients who have found their dream properties with us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials Preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="What Our Clients Say"
            subtitle="Don't just take our word for it - hear from our satisfied clients"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/testimonials"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Read More Testimonials
            </Link>
          </div>
        </div>
      </section>

      {/* Call-to-Action Banner */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Looking for your dream property? Let's make it happen.
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact our experts today and take the first step towards your dream property.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Our Experts
          </Link>
        </div>
      </section>
    </div>
  );
}

