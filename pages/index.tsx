import React from 'react';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import { APP_TITLE, APP_DESCRIPTION } from '@/constants';

export default function Home() {
  // Sample property data for demonstration
  const sampleProperties = [
    {
      title: 'Luxury Villa in Bali',
      description: 'Beautiful villa with stunning ocean views, private pool, and modern amenities. Perfect for a relaxing getaway.',
      image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80',
      price: 250,
      rating: 4.9,
      location: 'Bali, Indonesia',
    },
    {
      title: 'Modern Apartment in Tokyo',
      description: 'Stylish apartment in the heart of Tokyo with easy access to public transportation and local attractions.',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      price: 150,
      rating: 4.7,
      location: 'Tokyo, Japan',
    },
    {
      title: 'Cozy Cottage in Scotland',
      description: 'Charming countryside cottage surrounded by nature. Ideal for a peaceful retreat and hiking adventures.',
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
      price: 120,
      rating: 4.8,
      location: 'Scottish Highlands, UK',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">{APP_TITLE}</h1>
          <p className="mt-2 text-gray-600">{APP_DESCRIPTION}</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <section className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Discover Your Perfect Stay
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Explore unique properties and book your next adventure
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button text="Explore Listings" variant="primary" size="large" />
            <Button text="Become a Host" variant="outline" size="large" />
          </div>
        </section>

        {/* Property Listings */}
        <section>
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">
            Featured Properties
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sampleProperties.map((property, index) => (
              <Card key={index} {...property} />
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="mt-16 text-center bg-white rounded-lg shadow-md p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Your Journey?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of travelers discovering unique accommodations around the world.
            Book your next stay with confidence.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button text="View All Listings" variant="primary" size="medium" />
            <Button text="Learn More" variant="secondary" size="medium" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-500 text-sm">
            © 2025 ALX Listing App. Built with Next.js, TypeScript, and TailwindCSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
