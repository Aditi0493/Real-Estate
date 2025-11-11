import SectionTitle from '@/components/SectionTitle';
import TestimonialCard from '@/components/TestimonialCard';
import Link from 'next/link';

export const metadata = {
  title: 'Testimonials - Kanti Real Estate Solutions',
  description: 'Read what our satisfied clients have to say about Kanti Real Estate Solutions.',
};

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Rajesh Kumar',
    role: 'Property Buyer',
    quote:
      'Kanti Real Estate Solutions helped us find our dream home. Their transparency and professionalism made the entire process smooth and stress-free. The team was always available to answer our questions and guided us through every step.',
    image: '/assets/team1.png',
  },
  {
    name: 'Priya Sharma',
    role: 'Commercial Property Investor',
    quote:
      'Excellent service and verified properties. They guided us through every step and ensured all legal documents were in order. Highly recommended! The commercial space we purchased has been a great investment.',
    image: '/assets/team2.png',
  },
  {
    name: 'Amit Patel',
    role: 'Land Investor',
    quote:
      'Found the perfect agricultural land through Kanti. Their team is knowledgeable, trustworthy, and always available to answer questions. The property verification process was thorough and transparent.',
    image: '/assets/team3.png',
  },
  {
    name: 'Sunita Verma',
    role: 'Apartment Buyer',
    quote:
      'We were looking for a modern apartment and Kanti helped us find exactly what we needed. The entire team was professional, and the process was hassle-free. Great experience overall!',
    image: '/assets/team1.png',
  },
  {
    name: 'Vikram Singh',
    role: 'Residential Plot Buyer',
    quote:
      'Purchased a residential plot through Kanti. All documents were verified, and the deal was transparent. The team ensured everything was legally sound before we finalized. Highly satisfied!',
    image: '/assets/team2.png',
  },
  {
    name: 'Anita Desai',
    role: 'Commercial Space Renter',
    quote:
      'Rented a commercial space through Kanti. The property was exactly as described, and the rental agreement was clear and fair. The team made the entire process very smooth.',
    image: '/assets/team3.png',
  },
];

export default function TestimonialsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h1>
          <p className="text-xl text-blue-100">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Join Our Satisfied Clients?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Contact us today and let us help you find your dream property.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}

