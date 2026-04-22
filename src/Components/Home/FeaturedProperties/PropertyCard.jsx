import React, { useState } from 'react';
import { Heart, BedSingle, Bath, MapPin } from 'lucide-react';

const PropertyCard = ({ title, beds, baths, location, imageUrl }) => {
  // State to handle the heart toggle (favorite)
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <div className="group flex flex-col bg-white  border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer">
      
      {/* Image Wrapper */}
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
        />
        
        {/* Modern Glassmorphism Heart Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation(); // Prevents clicking the card when clicking the heart
            setIsFavorited(!isFavorited);      
          }}
          className="absolute top-4 right-4 p-2.5 bg-white/70 backdrop-blur-md rounded-full shadow-sm hover:bg-white hover:scale-110 transition-all z-10"
        >
          <Heart 
            className={`w-5 h-5 transition-colors ${isFavorited ? 'fill-red-500 text-red-500' : 'text-slate-600'}`} 
            strokeWidth={isFavorited ? 0 : 2}
          />
        </button>
      </div>

      {/* Content Area */}
      <div className="p-5 md:p-6 flex flex-col flex-grow">
        
        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 leading-snug mb-3 line-clamp-2 group-hover:text-slate-800 transition-colors">
          {title}
        </h3>

        {/* Meta Info (Beds, Baths, Location) with Icons for Premium UX */}
        <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-500 mb-4">
          <div className="flex items-center gap-1.5">
            <BedSingle className="w-4 h-4 text-slate-400" />
            <span>{beds} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-slate-400" />
            <span>{baths} Baths</span>
          </div>
        </div>
        
        {/* Location */}
        <div className="flex items-center gap-1.5 text-sm text-slate-500 mb-6">
          <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <span className="truncate">{location}</span>
        </div>

          <span className="text-sm font-semibold text-slate-500  decoration-2 decoration-transparent transition-all">
            Choose dates to calculate price
          </span>
       
      </div>
    </div>
  );
};

export default PropertyCard;