'use client';

import { useState } from 'react';
import SectionTitle from '@/components/SectionTitle';
import PropertyCard from '@/components/PropertyCard';

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  area: string;
  status: string;
  type: string;
  image: string;
  features: string[];
}

const allProperties: Property[] = [
  {
    id: 1,
    title: 'Luxury Villa in Prime Location',
    location: 'City Center, Downtown',
    price: '$450,000',
    area: '2,500 sq ft',
    status: 'Available',
    type: 'Residential',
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
    type: 'Commercial',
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
    type: 'Agricultural',
    image: '/assets/category66.png',
    features: ['Fertile Soil', 'Water Access', 'Road Access'],
  },
  {
    id: 4,
    title: 'Modern 2 BHK Apartment',
    location: 'Residential Complex',
    price: '$180,000',
    area: '1,200 sq ft',
    status: 'Available',
    type: 'Residential',
    image: '/assets/main.png',
    features: ['2 BHK', 'Gym', 'Pool'],
  },
  {
    id: 5,
    title: 'Commercial Plot - 10,000 sq ft',
    location: 'Industrial Area',
    price: '$350,000',
    area: '10,000 sq ft',
    status: 'Available',
    type: 'Commercial',
    image: '/assets/category2.png',
    features: ['Main Road', 'Approved', 'Ready to Build'],
  },
  {
    id: 6,
    title: 'Farmhouse with 2 Acres',
    location: 'Countryside',
    price: '$280,000',
    area: '2 Acres',
    status: 'Available',
    type: 'Agricultural',
    image: '/assets/category3.png',
    features: ['Farmhouse', 'Well', 'Electricity'],
  },
  {
    id: 7,
    title: '3 BHK Independent House',
    location: 'Suburban Area',
    price: '$320,000',
    area: '2,200 sq ft',
    status: 'Available',
    type: 'Residential',
    image: '/assets/category4.png',
    features: ['3 BHK', 'Garden', 'Parking'],
  },
  {
    id: 8,
    title: 'Retail Space - Ground Floor',
    location: 'Shopping District',
    price: '$3,500/month',
    area: '1,500 sq ft',
    status: 'Available',
    type: 'Commercial',
    image: '/assets/services-img.png',
    features: ['Prime Location', 'High Footfall', 'Parking'],
  },
];

interface Filters {
  type: string;
  location: string;
  priceRange: string;
  status: string;
}

export default function PropertiesPage() {
  const [filters, setFilters] = useState<Filters>({
    type: 'All',
    location: 'All',
    priceRange: 'All',
    status: 'All',
  });

  const handleFilterChange = (key: keyof Filters, value: string) => {
    try {
      setFilters({
        ...filters,
        [key]: value,
      });
    } catch (error) {
      console.warn('Filter change error:', error);
      alert('Warning: Unable to update filter. Please try again.');
    }
  };

  const handleClearFilters = () => {
    try {
      setFilters({ type: 'All', location: 'All', priceRange: 'All', status: 'All' });
    } catch (error) {
      console.warn('Clear filters error:', error);
      alert('Warning: Unable to clear filters. Please refresh the page.');
    }
  };

  const filteredProperties = allProperties.filter((property) => {
    if (filters.type !== 'All' && property.type !== filters.type) return false;
    if (filters.status !== 'All' && property.status !== filters.status) return false;
    return true;
  });

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Browse Properties</h1>
          <p className="text-xl text-blue-100">Find your perfect property from our verified listings</p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50 sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
              >
                <option>All</option>
                <option>Residential</option>
                <option>Commercial</option>
                <option>Agricultural</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <select
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
              >
                <option>All</option>
                <option>City Center</option>
                <option>Business District</option>
                <option>Suburban Area</option>
                <option>Outskirts</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
              <select
                value={filters.priceRange}
                onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
              >
                <option>All</option>
                <option>Under $200,000</option>
                <option>$200,000 - $400,000</option>
                <option>Over $400,000</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
              >
                <option>All</option>
                <option>Available</option>
                <option>Sold</option>
                <option>Under Contract</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-gray-600">
              Showing {filteredProperties.length} of {allProperties.length} properties
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          {filteredProperties.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No properties found matching your filters.</p>
              <button
                onClick={handleClearFilters}
                className="mt-4 text-blue-600 hover:text-blue-700 font-semibold"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

