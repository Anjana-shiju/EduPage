import React from 'react';
import HeroImage from '../assets/hero.jpg'; 

const Hero = () => {
  return (
    <section 
      className="w-full flex items-center justify-center text-white overflow-hidden"
      style={{ 
        background: 'linear-gradient(90deg, #DB0082 0%, #017CBA 100%)',
        minHeight: '634px' 
      }}
    >
      <div className="max-w-[1216px] w-full px-6 py-12 md:py-0 flex flex-col md:flex-row items-center gap-10 md:gap-12">
        
        {/* Left Content Area */}
        <div className="flex-1 space-y-3 text-center md:text-left order-2 md:order-1">
          <h1 className="text-3xl md:text-6xl font-bold leading-tight">
            Master Your <br />
            <span className="text-[#017CBA]">Academic Goals</span> <br />
            with Expert Guidance
          </h1>
          
          <p className="text-sm md:text-lg opacity-90 max-w-[500px] mx-auto md:mx-0">
            From school tuition to competitive exam preparation, get personalized online coaching that adapts to your learning style and schedule.
          </p>

          {/* Stats Section */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 text-xs md:text-sm font-medium pt-2">
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M9.60417 1.91249C9.64069 1.83871 9.6971 1.7766 9.76705 1.73318C9.83699 1.68976 9.91768 1.66675 10 1.66675C10.0823 1.66675 10.163 1.68976 10.233 1.73318C10.3029 1.7766 10.3593 1.83871 10.3958 1.91249L12.3208 5.81166C12.4476 6.0683 12.6348 6.29033 12.8664 6.4587C13.0979 6.62707 13.3668 6.73675 13.65 6.77833L17.955 7.40833C18.0366 7.42014 18.1132 7.45455 18.1762 7.50766C18.2393 7.56076 18.2862 7.63045 18.3117 7.70883C18.3372 7.78721 18.3402 7.87116 18.3205 7.95119C18.3008 8.03121 18.259 8.10412 18.2 8.16166L15.0867 11.1933C14.8813 11.3934 14.7277 11.6404 14.639 11.913C14.5503 12.1856 14.5292 12.4757 14.5775 12.7583L15.3125 17.0417C15.3269 17.1232 15.3181 17.2071 15.2871 17.2839C15.2561 17.3607 15.2041 17.4272 15.1371 17.4758C15.0701 17.5245 14.9908 17.5533 14.9082 17.5591C14.8256 17.5648 14.7431 17.5472 14.67 17.5083L10.8217 15.485C10.5681 15.3518 10.286 15.2823 9.99959 15.2823C9.71319 15.2823 9.43107 15.3518 9.1775 15.485L5.33 17.5083C5.25694 17.547 5.1745 17.5644 5.09204 17.5585C5.00959 17.5527 4.93043 17.5238 4.86358 17.4752C4.79673 17.4266 4.74486 17.3601 4.71388 17.2835C4.6829 17.2069 4.67405 17.1231 4.68834 17.0417L5.4225 12.7592C5.471 12.4764 5.44999 12.1862 5.36128 11.9134C5.27258 11.6406 5.11884 11.3935 4.91334 11.1933L1.8 8.16249C1.7405 8.10502 1.69833 8.03199 1.6783 7.95172C1.65828 7.87145 1.6612 7.78717 1.68673 7.70848C1.71227 7.6298 1.75939 7.55986 1.82273 7.50665C1.88607 7.45343 1.96309 7.41907 2.045 7.40749L6.34917 6.77833C6.63272 6.73708 6.90199 6.62754 7.13382 6.45915C7.36565 6.29076 7.55309 6.06855 7.68 5.81166L9.60417 1.91249Z" stroke="#EAB308" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/></svg>
              4.9/5 Rating
            </div>
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M13.3333 17.5V15.8333C13.3333 14.9493 12.9821 14.1014 12.357 13.4763C11.7319 12.8512 10.8841 12.5 10 12.5H5.00001C4.11595 12.5 3.2681 12.8512 2.64298 13.4763C2.01786 14.1014 1.66667 14.9493 1.66667 15.8333V17.5" stroke="#2563EB" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/><path d="M7.50001 9.16667C9.34095 9.16667 10.8333 7.67428 10.8333 5.83333C10.8333 3.99238 9.34095 2.5 7.50001 2.5C5.65906 2.5 4.16667 3.99238 4.16667 5.83333C4.16667 7.67428 5.65906 9.16667 7.50001 9.16667Z" stroke="#2563EB" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/><path d="M18.3333 17.5V15.8333C18.3328 15.0948 18.087 14.3773 17.6345 13.7936C17.182 13.2099 16.5485 12.793 15.8333 12.6083" stroke="#2563EB" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/><path d="M13.3333 2.60834C14.0504 2.79192 14.6859 3.20892 15.1397 3.7936C15.5935 4.37827 15.8399 5.09736 15.8399 5.8375C15.8399 6.57765 15.5935 7.29674 15.1397 7.88141C14.6859 8.46609 14.0504 8.88309 13.3333 9.06667" stroke="#2563EB" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/></svg>
              50,000+ Students
            </div>
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 5.83331V17.5" stroke="#F97316" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/><path d="M2.49999 15C2.27898 15 2.06701 14.9122 1.91073 14.7559C1.75445 14.5996 1.66666 14.3877 1.66666 14.1667V3.33333C1.66666 3.11232 1.75445 2.90036 1.91073 2.74408C2.06701 2.5878 2.27898 2.5 2.49999 2.5H6.66666C7.55071 2.5 8.39856 2.85119 9.02368 3.47631C9.6488 4.10143 9.99999 4.94928 9.99999 5.83333C9.99999 4.94928 10.3512 4.10143 10.9763 3.47631C11.6014 2.85119 12.4493 2.5 13.3333 2.5H17.5C17.721 2.5 17.933 2.5878 18.0892 2.74408C18.2455 2.90036 18.3333 3.11232 18.3333 3.33333V14.1667C18.3333 14.3877 18.2455 14.5996 18.0892 14.7559C17.933 14.9122 17.721 15 17.5 15H12.5C11.8369 15 11.2011 15.2634 10.7322 15.7322C10.2634 16.2011 9.99999 16.837 9.99999 17.5C9.99999 16.837 9.7366 16.2011 9.26776 15.7322C8.79892 15.2634 8.16303 15 7.49999 15H2.49999Z" stroke="#F97316" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/></svg>
              500+ Courses
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4">
            <button className="w-[174px] h-[44px] bg-[#017CBA] text-white rounded-[10px] font-semibold text-sm hover:opacity-90 transition-all shadow-lg">
              Explore Courses
            </button>
            <button className="w-[183.6px] h-[44px] bg-white text-[#017CBA] border border-[#017CBA] rounded-[10px] font-semibold flex items-center justify-center gap-2 text-sm hover:bg-gray-50 transition-all shadow-md">
              <svg width="24" height="16" viewBox="0 0 24 16" fill="none"><path d="M4 2L13.3333 8L4 14V2Z" stroke="#017CBA" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Watch Demo
            </button>
          </div>
        </div>

        {/* Right Image Section with BADGE ALIGNMENT */}
        <div className="relative flex-shrink-0 flex items-center justify-center order-1 md:order-2 w-full md:w-auto mt-10 md:mt-0">
          <div className="relative w-[300px] h-[240px] md:w-[550px] md:h-[400px]">
            
            {/* 1. Live Classes Badge (Overlapping top-left corner) */}
            <div className="absolute -top-4 -left-4 md:-top-2 md:-left-5   rounded-[10px] bg-white text-slate-800 px-6 py-3  text-[10px] md:text-xs font-bold shadow-2xl z-15 flex items-center gap-2 border border-white/50">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Live Classes
            </div>

            {/* Main Image Container (with curved edges like Figma) */}
            <div className="w-full h-full rounded-[30px] overflow-hidden shadow-2xl border-4 border-white/20 relative z-10">
              <img src={HeroImage} alt="Hero Student" className="w-full h-full object-cover" />
            </div>

            {/* 2. Success Rate Badge (Overlapping bottom-right corner) */}
            <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-10 bg-white p-4 rounded-2xl shadow-2xl z-15 text-center min-w-[100px] md:min-w-[80px] border border-white/50">
              <div className="text-[#017CBA] text-xl md:text-2xl font-black">98%</div>
              <div className="text-slate-500 text-[8px] md:text-[10px] font-bold uppercase tracking-widest">Success Rate</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;