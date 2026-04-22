import React, { useState, useEffect, useRef } from 'react';
import { Home, Calendar, Users, Search, ChevronDown, Check } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import bannerImage from '../../assets/bannerImg.png'; 

const Banner = () => {
  // Calendar State
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);

  // Custom Dropdown States
  const [typeOpen, setTypeOpen] = useState(false);
  const [selectedType, setSelectedType] = useState('Select Type');
  
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [selectedGuests, setSelectedGuests] = useState('Add Guests');

  // Refs for closing dropdowns when clicking outside
  const typeRef = useRef(null);
  const guestsRef = useRef(null);

  // Handle click outside to close dropdowns smoothly
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (typeRef.current && !typeRef.current.contains(event.target)) setTypeOpen(false);
      if (guestsRef.current && !guestsRef.current.contains(event.target)) setGuestsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Dropdown Options
  const typeOptions = ['Condo', 'House', 'Studio', 'Townhome'];
  const guestOptions = ['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5+ Guests'];

  return (
    <div className="relative w-full h-screen min-h-[600px] flex flex-col items-center justify-center ">
      
      {/* Background Image */}
      <img 
        src={bannerImage} 
        alt="Luxury Property" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/20" />

      {/* Main Content */}
      <div className="relative z-10 w-full px-4 h-full py-5 sm:px-6 lg:px-8 flex flex-col items-center justify-end mt-8">
   

        {/* The Floating Pill Search Bar */}
        <div className="w-full max-w-5xl bg-white rounded-[32px] md:rounded-full shadow-2xl p-2 flex flex-col md:flex-row items-center md:items-stretch divide-y md:divide-y-0 md:divide-x divide-gray-200">
          
          {/* 1. Custom Property Type Dropdown */}
          <div 
            ref={typeRef}
            onClick={() => {
              setTypeOpen(!typeOpen);
              setGuestsOpen(false); 
            }}
            className="w-full md:flex-[1.2] relative flex items-center gap-3 px-6 py-4 hover:bg-gray-50 rounded-t-[24px] md:rounded-l-full md:rounded-tr-none transition-colors cursor-pointer group"
          >
            <Home className="text-gray-400 group-hover:text-black transition-colors w-6 h-6 flex-shrink-0" />
            <div className="flex flex-col w-full">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Accommodation</span>
              <div className="flex items-center justify-between mt-0.5">
                <span className={`font-semibold ${selectedType === 'Select Type' ? 'text-gray-400 font-normal' : 'text-slate-900'}`}>
                  {selectedType}
                </span>
                {/* Arrow points up when open */}
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${typeOpen ? 'rotate-180' : ''}`} />
              </div>
            </div>

            {/* DARK UPWARD Opening Glassmorphism Dropdown Menu */}
            <div className={`absolute bottom-full left-0 mb-2 w-full min-w-[200px] bg-black/80 backdrop-blur-[1px] rounded-2xl shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden z-[60] transition-all duration-300 origin-bottom ${
              typeOpen ? 'opacity-100 translate-y-0 scale-y-100 visible' : 'opacity-0 translate-y-2 scale-y-95 invisible'
            }`}>
              <div className="py-2">
                {typeOptions.map((option) => (
                  <div 
                    key={option}
                    onClick={(e) => {
                      e.stopPropagation(); 
                      setSelectedType(option);
                      setTypeOpen(false);
                    }}
                    className="px-6 py-3 hover:bg-white/10 cursor-pointer flex items-center justify-between transition-colors group/item"
                  >
                    <span className={`text-sm ${selectedType === option ? 'font-semibold text-white' : 'text-gray-300 group-hover/item:text-white'}`}>
                      {option}
                    </span>
                    {selectedType === option && <Check className="w-4 h-4 text-white" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Dates Section */}
          <div className="w-full md:flex-[1.8] flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer group">
            <Calendar className="text-gray-400 group-hover:text-black transition-colors w-6 h-6 flex-shrink-0" />
            <div className="flex w-full items-center justify-between gap-4">
              
              <div className="flex flex-col w-full relative z-40">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Check In</span>
                <DatePicker
                  selected={checkInDate}
                  onChange={(date) => setCheckInDate(date)}
                  selectsStart
                  startDate={checkInDate}
                  endDate={checkOutDate}
                  minDate={new Date()} 
                  placeholderText="Add Date"
                  popperPlacement="top-start" 
                  className="w-full bg-transparent outline-none text-slate-900 font-semibold mt-0.5 cursor-pointer placeholder:font-normal placeholder:text-gray-400"
                />
              </div>
              
              <div className="w-px h-8 bg-gray-300 hidden md:block"></div>
              
              <div className="flex flex-col w-full relative z-40">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Check Out</span>
                <DatePicker
                  selected={checkOutDate}
                  onChange={(date) => setCheckOutDate(date)}
                  selectsEnd
                  startDate={checkInDate}
                  endDate={checkOutDate}
                  minDate={checkInDate || new Date()} 
                  placeholderText="Add Date"
                  popperPlacement="top-start" 
                  className="w-full bg-transparent outline-none text-slate-900 font-semibold mt-0.5 cursor-pointer placeholder:font-normal placeholder:text-gray-400"
                />
              </div>
            </div>
          </div>

          {/* 3. Custom Guests Dropdown */}
          <div 
            ref={guestsRef}
            onClick={() => {
              setGuestsOpen(!guestsOpen);
              setTypeOpen(false); 
            }}
            className="w-full md:flex-1 relative flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer group"
          >
            <Users className="text-gray-400 group-hover:text-black transition-colors w-6 h-6 flex-shrink-0" />
            <div className="flex flex-col w-full">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Guests</span>
              <div className="flex items-center justify-between mt-0.5">
                <span className={`font-semibold ${selectedGuests === 'Add Guests' ? 'text-gray-400 font-normal' : 'text-slate-900'}`}>
                  {selectedGuests}
                </span>
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${guestsOpen ? 'rotate-180' : ''}`} />
              </div>
            </div>

            {/* DARK UPWARD Opening Glassmorphism Dropdown Menu */}
            <div className={`absolute bottom-full left-0 mb-2 w-full min-w-[200px] bg-black/80 backdrop-blur-[1px] rounded-2xl shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden z-[60] transition-all duration-300 origin-bottom ${
              guestsOpen ? 'opacity-100 translate-y-0 scale-y-100 visible' : 'opacity-0 translate-y-2 scale-y-95 invisible'
            }`}>
              <div className="py-2">
                {guestOptions.map((option) => (
                  <div 
                    key={option}
                    onClick={(e) => {
                      e.stopPropagation(); 
                      setSelectedGuests(option);
                      setGuestsOpen(false);
                    }}
                    className="px-6 py-3 hover:bg-white/10 cursor-pointer flex items-center justify-between transition-colors group/item"
                  >
                    <span className={`text-sm ${selectedGuests === option ? 'font-semibold text-white' : 'text-gray-300 group-hover/item:text-white'}`}>
                      {option}
                    </span>
                    {selectedGuests === option && <Check className="w-4 h-4 text-white" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Search Button */}
          <div className="w-full md:w-auto p-2">
            <button className="w-full md:w-auto bg-black text-white px-8 py-4 md:py-5 rounded-2xl md:rounded-full font-bold tracking-widest text-sm uppercase hover:bg-neutral-800 transition-all shadow-lg flex items-center justify-center gap-2">
              <Search className="w-5 h-5" />
              <span className="md:hidden lg:block">Search</span>
            </button>
          </div>

        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .react-datepicker-wrapper { width: 100%; }
        .react-datepicker__input-container { width: 100%; }
      `}} />
    </div>
  );
};

export default Banner;