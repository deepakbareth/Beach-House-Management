import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom'; // 1. Imported useLocation and Link
import logo from '../../assets/websiteLogo.png'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // 2. Get current URL path to calculate active state manually

  // 3. Added hashes (#) to the home routes. This forces them to navigate to the home page
  // but keeps them unique so they don't ALL light up as "active" at the same time.
  const navLinks = [
    { name: 'Home', to: '/beachhousemanagement/' },
    { name: 'BOOK A RENTAL', to: '/beachhousemanagement/book-a-rental' },
    { name: 'PROPERTY MANAGEMENT', to: '/beachhousemanagement/#property' },
    { name: 'CONTACT US', to: '/beachhousemanagement/#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      
      {/* The dark, flat semi-transparent bar */}
      <div className="w-full bg-neutral-900/60 h-16 md:h-30 relative">
        <div className="max-w-7xl mx-auto h-full px-6 lg:px-8 flex items-center justify-end">

          <div className="absolute left-4 lg:left-8 top-0 bg-white h-28 md:h-50 w-32 md:w-58 flex items-center justify-center z-10 border-b border-gray-100 shadow-sm hover:opacity-90 transition-opacity">
            <Link to="/beachhousemanagement/" className="w-full h-full flex items-center justify-center cursor-pointer">
              <img
                src={logo}
                alt="FiveStar Property"
                className="w-full h-full object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 lg:space-x-14">
            {navLinks.map((link) => {
              // Calculate exact match (including the hash) so only the specific clicked link activates
              const currentPath = location.pathname + location.hash;
              const isActive = currentPath === link.to;

              return (
                <Link
                  key={link.name}
                  to={link.to}
                  className={`relative text-white text-xs lg:text-[18px] font-semibold tracking-wide uppercase transition-colors hover:text-gray-300 py-1
                    /* Beautiful Animated Underline */
                    after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-white after:transition-all after:duration-300
                    ${isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'}
                  `}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button for Responsiveness */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(true)}
              className="text-white hover:text-gray-300 transition-colors focus:outline-none"
            >
              <Menu size={28} />
            </button>
          </div>

        </div>
      </div>

      {/* Optional: Dark background overlay when menu is open */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Modern Right-Side Mobile Drawer */}
      <div
        className={`fixed top-15 right-0 rounded-3xl w-64 bg-black/55 backdrop-blur-[10px] shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Close Button (X) at the top right of the drawer */}
        <div className="flex justify-end p-4 h-16 items-center">
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:text-gray-400 transition-colors focus:outline-none"
          >
            <X size={28} />
          </button>
        </div>

        {/* Drawer Links */}
        <div className="flex flex-col px-6 space-y-2">
          {navLinks.map((link) => {
             const currentPath = location.pathname + location.hash;
             const isActive = currentPath === link.to;

             return (
              <Link
                key={link.name}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`relative w-fit text-white text-[15px] font-semibold tracking-wider py-4 border-b border-[#333333] uppercase transition-colors hover:text-gray-300
                  /* Beautiful Animated Underline for Mobile */
                  after:content-[''] after:absolute after:bottom-3 after:left-0 after:h-[2px] after:bg-white after:transition-all after:duration-300
                  ${isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'}
                `}
              >
                {link.name}
              </Link>
             );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;