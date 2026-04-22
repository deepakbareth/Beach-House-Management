import React from 'react';
import { Quote } from 'lucide-react';

const ReviewSlide = ({ review, isFading }) => {
  return (
    <div className={`max-w-6xl px-8 md:px-5 transition-opacity duration-300 ease-in-out ${isFading ? 'opacity-0' : 'opacity-100'}`}>
      
      {/* Location */}
      <p className="text-cyan-400 font-medium tracking-widest uppercase text-xs md:text-sm mb-6">
        {review.location}
      </p>
      
      {/* Review Text */}
      <p className="text-lg md:text-2xl text-white font-light leading-relaxed md:leading-loose mb-8 italic">
        "{review.text}"
      </p>
      
      {/* Name with decorative lines */}
      <div className="flex items-center justify-center gap-4">
        <div className="w-8 h-[1px] bg-cyan-500/50"></div>
        <p className="text-white font-semibold tracking-wide">
          {review.name}
        </p>
        <div className="w-8 h-[1px] bg-cyan-500/50"></div>
      </div>

    </div>
  );
};

export default ReviewSlide;