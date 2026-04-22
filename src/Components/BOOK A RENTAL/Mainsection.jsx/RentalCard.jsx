import React, { useState } from 'react';

const RentalCard = ({ rental }) => {
  // State to track if the image has finished downloading
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="group cursor-pointer flex flex-col gap-3 w-full">
      
      {/* Image Container: Fixed aspect ratio, hidden overflow for the zoom effect */}
      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[20px] bg-gray-100 shadow-sm">
        <img
          src={rental.imageUrl}
          alt={rental.title}
          loading="lazy" // Native browser lazy loading
          onLoad={() => setIsLoaded(true)} // Triggers when image is fully downloaded
          className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
            isLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
          }`}
        />
      </div>

      {/* Text Content Below Image */}
      <div className="flex flex-col gap-0.5 px-1">
        <div className="flex justify-between items-start gap-3">
          <h3 className="font-semibold text-gray-900 text-[15px] leading-tight line-clamp-2">
            {rental.title}
          </h3>
          
          {/* Rating (Only shows if a rating exists) */}
          {rental.rating && (
            <div className="flex items-center gap-1 flex-shrink-0 mt-0.5">
              {/* Native SVG Star */}
              <svg className="w-3.5 h-3.5 text-gray-900" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
              <span className="text-[14px] font-medium text-gray-900">{rental.rating}</span>
            </div>
          )}
        </div>
        
        <p className="text-gray-500 text-[14px]">{rental.type}</p>
      </div>
      
    </div>
  );
};

export default RentalCard;