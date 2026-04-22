import React from 'react';
import { NavLink } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a1a] text-white pt-16 pb-8 px-6 md:px-12 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-8 mb-16">
          
          {/* Column 1: Reservations & Contact */}
          <div className="flex flex-col gap-8">
            <div>
              <h4 className="text-lg md:text-xl font-bold tracking-wider uppercase mb-2">Reservations</h4>
              {/* Replace with your actual Reservations Phone Number */}
              <a href="tel:+1-555-123-4567" className="text-gray-300 hover:text-white transition-colors text-lg tracking-wide">
                +1 (555) 123-4567
              </a>
            </div>
            <a href="#" className="text-lg md:text-xl font-bold tracking-wider uppercase hover:text-gray-300 transition-colors">
              Contact Us
            </a>
          </div>

          {/* Column 2: Property Management & Login */}
          <div className="flex flex-col gap-8">
            <div>
              <h4 className="text-lg md:text-xl font-bold tracking-wider uppercase mb-2">Property Management / Realtor Referrals / Sales</h4>
              {/* Replace with your actual Property Management Phone Number */}
              <a href="tel:+1-555-987-6543" className="text-gray-300 hover:text-white transition-colors text-lg tracking-wide">
                +1 (555) 987-6543
              </a>
            </div>
           <NavLink 
    to="/beachhousemanagement/" 
    style={({ isActive }) => ({ color: isActive ? "gold" : "white", textDecoration: "none" })}
  >
    Home
  </NavLink>
  
          </div>

          {/* Column 3: Social Icons (Square matching screenshot) */}
          <div className="flex gap-4 w-full md:w-auto md:justify-end">
            {/* Replace href with your Instagram Link */}
         <div
              className="text-white hover:text-gray-400 transition-colors border-2 border-white hover:border-gray-400 p-1 rounded-sm flex items-center justify-center w-10 h-10"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </div>
            {/* Replace href with your Facebook Link */}
            <div
            
              className="text-white hover:text-gray-400 transition-colors border-2 border-white hover:border-gray-400 p-1 rounded-sm flex items-center justify-center w-10 h-10"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </div>
          </div>

        </div>

        {/* Bottom Section - Copyright (Removed third-party branding) */}
        <div className="border-t border-gray-700 pt-8 flex items-center justify-between text-center">
          <p className="text-gray-300 text-sm tracking-wide">
            Beach House Management LLC &copy; {currentYear}. All rights reserved.
          </p>
          <a 
  href="https://premiumbusinesswebsites.com/" 
  target="_blank" 
  rel="noopener noreferrer"
  className="flex items-center gap-2 "
>
  <span>Powered by</span>
  <span className="text-blue-400 font-bold tracking-wider">premiumbusinesswebsites</span>
</a>
        </div>


      </div>
    </footer>
  );
};

export default Footer;