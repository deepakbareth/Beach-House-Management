import React from 'react';
import { NavLink } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Navigation Links Array for clean mapping
  const navLinks = [
    { name: 'Home', path: '/beachhousemanagement/' },
    { name: 'Book a Rental', path: '/beachhousemanagement/book-a-rental' },
    { name: 'Property Management', path: '/beachhousemanagement/#property-management' },
    { name: 'Contact Us', path: '/beachhousemanagement/#contact' }
  ];

  return (
    <footer className="bg-[#111111] text-gray-300 pt-16 pb-8 px-6 md:px-12 font-sans border-t border-gray-800">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Top Section: 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:pl-30 gap-12 mb-16">
          
          {/* Column 1: Brand & Socials (Spans 4 columns on desktop) */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white tracking-widest uppercase mb-2">
                Beach House
              </h3>
              <p className="text-gray-400 text-[15px] leading-relaxed max-w-sm">
                Experience the ultimate coastal getaway. Premium property management and luxury vacation rentals tailored for unforgettable stays.
              </p>
            </div>
            
            {/* Social Icons */}
            <div className="flex gap-4 mt-2">
                   <svg className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
            
      <svg className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
             
            </div>
          </div>

          {/* Column 2: Quick Navigation (Spans 3 columns on desktop) */}
          <div className="md:col-span-3 flex flex-col gap-6">
            <h4 className="text-lg font-bold text-white tracking-wider uppercase">
              Explore
            </h4>
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
             <NavLink 
  key={link.name}
  to={link.path} 
  className={`
    text-[16px] text-white transition-all duration-300 hover:translate-x-1 w-fit
  `}
>
                  {link.name}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact Info (Spans 4 columns on desktop) */}
          <div className="md:col-span-4 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h4 className="text-sm font-bold text-gray-500 tracking-widest uppercase">
                Reservations
              </h4>
              <a href="tel:+1-555-123-4567" className="text-xl text-white hover:text-[#eab308] transition-colors font-light tracking-wide">
                +1 (000) 111-0000
              </a>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="text-sm font-bold text-gray-500 tracking-widest uppercase leading-tight">
                Property Management <br/> & Sales
              </h4>
              <a href="tel:+1-555-987-6543" className="text-xl text-white hover:text-[#eab308] transition-colors font-light tracking-wide">
                +1 (000) 111-0000
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Section: Copyright & Branding */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-gray-500 text-sm tracking-wide">
            Beach House Management LLC &copy; {currentYear}. All rights reserved.
          </p>
          <a 
            href="https://premiumbusinesswebsites.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 transition-colors"
          >
            <span>Powered by</span>
            <span className="text-[#3bc4e2] group-hover:text-[#6ee0ff] font-bold tracking-wider transition-colors">
              premiumbusinesswebsites
            </span>
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;