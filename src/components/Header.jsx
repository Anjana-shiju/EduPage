import React, { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative bg-white shadow-sm w-full font-sans border-b border-gray-100">
      <div className="flex items-center justify-between px-4 md:px-12 py-3 max-w-[1440px] mx-auto">
        
        {/* 1. Mobile Menu Toggle & Logo */}
        <div className="flex items-center gap-3">
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-slate-600">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {isOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
          
          <div className="flex items-center gap-2 cursor-pointer flex-shrink-0">
            <div className="text-[#016BA5]">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>
            <span className="text-lg md:text-xl font-bold text-slate-900">EduPlatform</span>
          </div>
        </div>

        {/* 2. Navigation Links (Hidden on Mobile) */}
        <ul className="hidden lg:flex items-center gap-8 text-[#374151] font-medium">
          <li className="text-[#016BA5] cursor-pointer">Home</li>
          <li className="flex items-center gap-1 cursor-pointer hover:text-[#016BA5]">
            Courses 
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 6L8 10L12 6" stroke="#374151" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </li>
          <li className="cursor-pointer hover:text-[#016BA5]">My Learning</li>
          <li className="cursor-pointer hover:text-[#016BA5]">Test Practice</li>
          <li className="cursor-pointer hover:text-[#016BA5]">About Us</li>
        </ul>

        {/* 3. Buttons Section - FIXED SIZE & COLOR */}
       <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
  <button 
    className="text-slate-700 font-medium border border-gray-300 hover:bg-slate-50 transition flex items-center justify-center bg-white"
    style={{ 
      height: '36px', 
      width: '62.6px', 
      borderRadius: '10px',
      fontSize: '14px' 
    }}
  >
    Login
  </button>
  <button 
    className="text-white font-medium hover:bg-[#015a8c] transition flex items-center justify-center flex-shrink-0"
    style={{ 
      backgroundColor: '#016BA5', // Inline aayi kodukkunnathaanu ippo safest
      height: '36px', 
      width: '77px', 
      borderRadius: '10px',
      fontSize: '14px'
    }}
  >
    Sign Up
  </button>
</div>
      </div>

      {/* 4. Mobile Dropdown Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t shadow-lg z-50">
          <ul className="flex flex-col p-4 space-y-4 text-slate-600 font-medium text-sm">
            <li className="text-[#016BA5]">Home</li>
            <li>Courses</li>
            <li>My Learning</li>
            <li>Test Practice</li>
            <li>About Us</li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Header;