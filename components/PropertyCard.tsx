"use client";

import Link from 'next/link';
import Image from 'next/image';

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  area?: string;
  status?: string;
  image: string;
  features?: string[];
}

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const handleViewDetails = (e: React.MouseEvent<HTMLAnchorElement>) => {
    try {
      // Navigation will happen via Next.js Link
      console.log(`Viewing details for property: ${property.title}`);
    } catch (error) {
      console.warn('Navigation error:', error);
      e.preventDefault();
      alert(`Warning: Unable to view details for ${property.title}. Please try again.`);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-64">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover"
          unoptimized
        />
        {property.status && (
          <span className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {property.status}
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{property.title}</h3>
        <p className="text-gray-600 mb-3 flex items-center">
          <svg
            className="w-5 h-5 mr-2 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          {property.location}
        </p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-blue-600">{property.price}</span>
          {property.area && (
            <span className="text-gray-600 text-sm">{property.area}</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {property.features?.map((feature, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs"
            >
              {feature}
            </span>
          ))}
        </div>
        <Link
          href={`/properties/${property.id || '#'}`}
          className="block w-full text-center bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          onClick={handleViewDetails}
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

