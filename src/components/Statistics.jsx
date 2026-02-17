import React from 'react';

const StatisticsSection = () => {
  return (
    <section className="bg-[#017CBA] text-white py-[80px] min-h-[586px] flex items-center">
      <div className="max-w-[1280px] mx-auto px-4 w-full">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Trusted by Thousands of Students
          </h2>
          <p className="text-white/80 text-lg">
            Our numbers speak for the quality of education we provide
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Stat Item 1: Active Students */}
          <div className="flex flex-col items-center text-center">
            {/* Icon Box: 64x64, 16px radius, 10% white */}
            <div className="w-16 h-16 bg-white/10 rounded-[16px] flex items-center justify-center mb-6">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21.3333 28V25.3333C21.3333 23.9188 20.7714 22.5623 19.7712 21.5621C18.771 20.5619 17.4145 20 16 20H8.00001C6.58552 20 5.22896 20.5619 4.22877 21.5621C3.22858 22.5623 2.66667 23.9188 2.66667 25.3333V28" stroke="white" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 14.6667C14.9455 14.6667 17.3333 12.2789 17.3333 9.33333C17.3333 6.38781 14.9455 4 12 4C9.05449 4 6.66667 6.38781 6.66667 9.33333C6.66667 12.2789 9.05449 14.6667 12 14.6667Z" stroke="white" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M29.3333 28V25.3333C29.3325 24.1516 28.9392 23.0037 28.2152 22.0698C27.4912 21.1358 26.4775 20.4688 25.3333 20.1733" stroke="white" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21.3333 4.17334C22.4806 4.46707 23.4974 5.13427 24.2235 6.06975C24.9497 7.00523 25.3438 8.15578 25.3438 9.34001C25.3438 10.5242 24.9497 11.6748 24.2235 12.6103C23.4974 13.5457 22.4806 14.2129 21.3333 14.5067" stroke="white" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-4xl font-bold mb-2">50,000+</h3>
            <p className="font-semibold text-lg">Active Students</p>
            <p className="text-white/70 text-sm mt-1">Learning with us</p>
          </div>

          {/* Stat Item 2: Courses Available */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-white/10 rounded-[16px] flex items-center justify-center mb-6">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 9.33325V27.9999" stroke="white" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4.00002 24C3.6464 24 3.30726 23.8595 3.05721 23.6095C2.80716 23.3594 2.66669 23.0203 2.66669 22.6667V5.33333C2.66669 4.97971 2.80716 4.64057 3.05721 4.39052C3.30726 4.14048 3.6464 4 4.00002 4H10.6667C12.0812 4 13.4377 4.5619 14.4379 5.5621C15.4381 6.56229 16 7.91885 16 9.33333C16 7.91885 16.5619 6.56229 17.5621 5.5621C18.5623 4.5619 19.9189 4 21.3334 4H28C28.3536 4 28.6928 4.14048 28.9428 4.39052C29.1929 4.64057 29.3334 4.97971 29.3334 5.33333V22.6667C29.3334 23.0203 29.1929 23.3594 28.9428 23.6095C28.6928 23.8595 28.3536 24 28 24H20C18.9392 24 17.9217 24.4214 17.1716 25.1716C16.4214 25.9217 16 26.9391 16 28C16 26.9391 15.5786 25.9217 14.8284 25.1716C14.0783 24.4214 13.0609 24 12 24H4.00002Z" stroke="white" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-4xl font-bold mb-2">500+</h3>
            <p className="font-semibold text-lg">Courses Available</p>
            <p className="text-white/70 text-sm mt-1">Across all categories</p>
          </div>

          {/* Stat Item 3: Success Rate */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-white/10 rounded-[16px] flex items-center justify-center mb-6">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.636 17.1868L22.656 28.5548C22.6786 28.6886 22.6598 28.8262 22.6021 28.9491C22.5445 29.072 22.4506 29.1744 22.3332 29.2425C22.2158 29.3106 22.0804 29.3413 21.945 29.3304C21.8097 29.3195 21.681 29.2675 21.576 29.1814L16.8026 25.5988C16.5722 25.4266 16.2923 25.3336 16.0046 25.3336C15.717 25.3336 15.4371 25.4266 15.2066 25.5988L10.4253 29.1801C10.3204 29.266 10.1918 29.3179 10.0566 29.3288C9.92148 29.3398 9.7862 29.3092 9.66886 29.2413C9.55151 29.1733 9.45767 29.0712 9.39987 28.9485C9.34206 28.8259 9.32302 28.6885 9.34531 28.5548L11.364 17.1868" stroke="white" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 18.6667C20.4183 18.6667 24 15.085 24 10.6667C24 6.24847 20.4183 2.66675 16 2.66675C11.5817 2.66675 8 6.24847 8 10.6667C8 15.085 11.5817 18.6667 16 18.6667Z" stroke="white" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-4xl font-bold mb-2">98%</h3>
            <p className="font-semibold text-lg">Success Rate</p>
            <p className="text-white/70 text-sm mt-1">In competitive exams</p>
          </div>

          {/* Stat Item 4: Hours of Content */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-white/10 rounded-[16px] flex items-center justify-center mb-6">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 28C22.6274 28 28 22.6274 28 16C28 9.37258 22.6274 4 16 4C9.37258 4 4 9.37258 4 16C4 22.6274 9.37258 28 16 28Z" stroke="white" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 8V16L21.3333 18.6667" stroke="white" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-4xl font-bold mb-2">10,000+</h3>
            <p className="font-semibold text-lg">Hours of Content</p>
            <p className="text-white/70 text-sm mt-1">High-quality videos</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;