import SectionTitle from '@/components/SectionTitle';
import Image from 'next/image';

export const metadata = {
  title: 'Gallery - Kanti Real Estate Solutions',
  description: 'Browse our gallery of properties, deals, and events.',
};

interface GalleryImage {
  src: string;
  category: string;
  alt: string;
}

const galleryImages: GalleryImage[] = [
  { src: '/assets/main-home.png', category: 'Residential', alt: 'Residential Property' },
  { src: '/assets/services-img.png', category: 'Commercial', alt: 'Commercial Space' },
  { src: '/assets/services-img.png', category: 'Commercial', alt: 'Business Space' },
  { src: '/assets/category2.png', category: 'Commercial', alt: 'Commercial Plot' },
  { src: '/assets/category3.png', category: 'Swimming', alt: 'Swimming area' },
  { src: '/assets/category4.png', category: 'Residential', alt: 'Independent House' },
  { src: '/assets/category5.png', category: 'Washroom', alt: 'washroom area' },
  { src: '/assets/category6.png', category: 'Garden', alt: 'Modern Apartment' },
  { src: '/assets/category33.png', category: 'Swimming', alt: 'Residential Property' },
  { src: '/assets/category55.png', category: 'Washroom', alt: 'washroom area' },
  { src: '/assets/category66.png', category: 'Agricultural', alt: 'farm land' },
  { src: '/assets/category333.png', category: 'Beach', alt: 'Farm Land' },
  { src: '/assets/ab2.png', category: 'Residential', alt: 'Property View' },
  { src: '/assets/ab3.png', category: 'Commercial', alt: 'Business Property' },
];

export default function GalleryPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Property Gallery</h1>
          <p className="text-xl text-blue-100">Explore our portfolio of verified properties</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="relative h-64 rounded-lg overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  unoptimized
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-end">
                  <div className="w-full p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <span className="text-white text-sm font-semibold bg-blue-600 px-3 py-1 rounded-full">
                      {image.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

