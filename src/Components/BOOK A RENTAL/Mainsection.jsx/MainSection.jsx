import React, { useState } from 'react';
import RentalCard from './RentalCard';

// INSTRUCTION: Import the data array we created in the last step here
import { rentalsData } from '../../../data/rentalsData'; 

const MainSection = () => {
  // Start by showing 12 items (3 rows of 4 on large screens)
  const [visibleCount, setVisibleCount] = useState(12);
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadMore = () => {
    setIsLoading(true);
    // Simulate a tiny network delay for a premium, deliberate UX feel
    setTimeout(() => {
      // Add 12 more items, but don't exceed the total array length
      setVisibleCount(prevCount => Math.min(prevCount + 12, rentalsData.length));
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="w-full min-h-screen bg-white pt-24 md:pt-[120px] pb-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header Section */}
        <div className="mb-12 flex flex-col items-center text-center gap-4">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 tracking-tight">
           Discover your next perfect coastal getaway.
          </h1>
          <p className="text-gray-500 mt-3 text-lg md:text-xl font-light">
            
          </p>
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
          {rentalsData.slice(0, visibleCount).map((rental) => (
            <RentalCard key={rental.id} rental={rental} />
          ))}
        </div>

        {/* Smooth 'See More' Button */}
        {visibleCount < rentalsData.length && (
          <div className="mt-16 flex justify-center">
            <button
              onClick={handleLoadMore}
              disabled={isLoading}
              className="cursor-pointer group relative flex items-center justify-center min-w-[160px] bg-gray-900 text-white px-8 py-3.5 rounded-full font-semibold text-[15px] tracking-wide transition-all duration-300 hover:bg-gray-800 hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-80 disabled:cursor-not-allowed disabled:transform-none active:scale-95"
            >
              {isLoading ? (
                /* Native SVG Animated Spinner */
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <span>Show More</span>
              )}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default MainSection;