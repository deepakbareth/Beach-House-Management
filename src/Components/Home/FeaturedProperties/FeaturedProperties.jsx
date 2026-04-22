import React from 'react';
import PropertyCard from './PropertyCard';
import f1 from '../../../assets/featuredPropImg/f1.png';
import f2 from '../../../assets/featuredPropImg/f2.png';
import f3 from '../../../assets/featuredPropImg/f3.png';
import f4 from '../../../assets/featuredPropImg/f4.png';
import f5 from '../../../assets/featuredPropImg/f5.png';
import f6 from '../../../assets/featuredPropImg/f6.png';


const FeaturedProperties = () => {
  // Data extracted exactly from your old design
 const propertiesData = [
    {
      id: 1,
      title: 'Charming Coastal Blue Beach House',
      beds: 3,
      baths: 2,
      location: 'Key West, FL',
      imageUrl: f1
    },
    {
      id: 2,
      title: 'Modern Master Bedroom Suite Getaway',
      beds: 1,
      baths: 1,
      location: 'Austin, TX',
      imageUrl: f2      
    },
    {
      id: 3,
      title: 'Luxury Patio Retreat with Outdoor Seating',
      beds: 4,
      baths: 3,
      location: 'Scottsdale, AZ',
      imageUrl: f3
    },
    {
      id: 4,
      title: 'Family-Friendly Home with Private BBQ Backyard',
      beds: 2,
      baths: 1.5,
      location: 'Myrtle Beach, SC',
      imageUrl: f4
    },
    {
      id: 5,
      title: 'Beautiful Open-Concept Living & Kitchen Area',
      beds: 3,
      baths: 2,
      location: 'San Diego, CA',
      imageUrl: f5
    },
    {
      id: 6,
      title: 'Sunny Retreat with Private Pool Deck',
      beds: 4,
      baths: 3,
      location: 'Orlando, FL',
      imageUrl: f6
    }
  ];

  return (
    <section className="w-full py-20 md:py-18 bg-white">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Section Header (Matching your screenshot) */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-light text-slate-900 tracking-tight">
            Our Featured <span className="font-semibold">Properties</span>
          </h2>
          {/* Subtle grey underline centered */}
          <div className="w-24 h-1 bg-gray-300 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* CSS Grid for Responsive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {propertiesData.map((property) => (
            <PropertyCard 
              key={property.id}
              title={property.title}
              beds={property.beds}
              baths={property.baths}
              location={property.location}
              imageUrl={property.imageUrl}
            />
          ))}
        </div>

        {/* Bottom Centered "View All" Button */}
        <div className="mt-16 flex justify-center">
          <button className="cursor-pointer group flex items-center gap-3 px-8 py-4 bg-slate-900 text-white text-sm font-bold uppercase tracking-widest rounded-full shadow-lg hover:bg-slate-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
           <a href="/beachhousemanagement/book-a-rental" className="flex items-center gap-3">
           
            <span>view all properties</span>
            </a>
           
          </button>
        </div>

      </div>
    </section>
  );
};

export default FeaturedProperties;
//view all properties button is not working because we don't have a page for it yet. We can create a new page for all properties and link the button to that page in the future.