import React from 'react';

const WhyChooseSection = () => {
  const features = [
    {
      title: "Live Interactive Classes",
      desc: "Attend live classes with real-time interaction, whiteboard sharing, and instant doubt resolution.",
     icon: 
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 13L21.223 16.482C21.2983 16.5321 21.3858 16.5609 21.4761 16.5652C21.5664 16.5695 21.6563 16.5493 21.736 16.5066C21.8157 16.4639 21.8824 16.4004 21.9289 16.3228C21.9754 16.2452 22 16.1565 22 16.066V7.87002C22 7.78204 21.9768 7.69562 21.9328 7.61947C21.8887 7.54332 21.8253 7.48014 21.7491 7.43632C21.6728 7.3925 21.5863 7.36958 21.4983 7.36988C21.4103 7.37017 21.324 7.39368 21.248 7.43802L16 10.5" stroke="#017CBA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M14 6H4C2.89543 6 2 6.89543 2 8V16C2 17.1046 2.89543 18 4 18H14C15.1046 18 16 17.1046 16 16V8C16 6.89543 15.1046 6 14 6Z" stroke="#017CBA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    },
    {
      title: "Doubt Clearing",
      desc: "24/7 doubt clearing through chat, voice calls, or dedicated doubt clearing sessions.",
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.9 20C9.80858 20.9791 12.0041 21.2443 14.0909 20.7478C16.1777 20.2514 18.0186 19.0259 19.2818 17.2922C20.545 15.5586 21.1474 13.4308 20.9806 11.2922C20.8137 9.15366 19.8886 7.14502 18.3718 5.62824C16.855 4.11146 14.8464 3.1863 12.7078 3.01946C10.5693 2.85263 8.44147 3.45509 6.70782 4.71829C4.97417 5.98149 3.74869 7.82236 3.25222 9.90916C2.75575 11.996 3.02094 14.1915 4 16.1L2 22L7.9 20Z" stroke="#017CBA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    },
    {
      title: "Flexible Scheduling",
      desc: "Choose class timings that fit your schedule with recorded sessions for missed classes.",
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 2V6M16 2V6M19 4H5C3.89543 4 3 4.89543 3 6V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V6C21 4.89543 20.1046 4 19 4ZM3 10H21" stroke="#017CBA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    },
    {
      title: "Test Series & Practice",
      desc: "Regular mock tests, chapter-wise quizzes, and previous year question papers.",
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V7L15 2ZM14 2V6C14 6.53043 14.2107 7.03914 14.5858 7.41421C14.9609 7.78929 15.4696 8 16 8H20M10 9H8M16 13H8M16 17H8" stroke="#017CBA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    },
    {
        title: "Progress Tracking",
        desc: "Detailed analytics of your performance with personalized improvement suggestions.",
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 7L13.5 15.5L8.5 10.5L2 17M16 7H22V13" stroke="#017CBA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    },
    {
        title: "Multi-language Support",
        desc: "Learn in your preferred language with content available in Hindi, English, and regional languages.",
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM12 2C9.43223 4.69615 8 8.27674 8 12C8 15.7233 9.43223 19.3038 12 22C14.5678 19.3038 16 15.7233 16 12C16 8.27674 14.5678 4.69615 12 2ZM2 12H22" stroke="#017CBA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    },
    {
        title: "Certified Instructors",
        desc: "Learn from experienced teachers with proven track records in their respective subjects.",
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 13C20 18 16.5 20.5 12.34 21.95C12.1222 22.0238 11.8855 22.0202 11.67 21.94C7.5 20.5 4 18 4 13V5.99996C4 5.73474 4.10536 5.48039 4.29289 5.29285C4.48043 5.10532 4.73478 4.99996 5 4.99996C7 4.99996 9.5 3.79996 11.24 2.27996C11.4519 2.09896 11.7214 1.99951 12 1.99951C12.2786 1.99951 12.5481 2.09896 12.76 2.27996C14.51 3.80996 17 4.99996 19 4.99996C19.2652 4.99996 19.5196 5.10532 19.7071 5.29285C19.8946 5.48039 20 5.73474 20 5.99996V13Z" stroke="#017CBA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    },
    {
        title: "24/7 Support",
        desc: "Round-the-clock technical and academic support to ensure smooth learning experience.",
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 14H6C6.53043 14 7.03914 14.2107 7.41421 14.5858C7.78929 14.9609 8 15.4696 8 16V19C8 19.5304 7.78929 20.0391 7.41421 20.4142C7.03914 20.7893 6.53043 21 6 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V12C3 9.61305 3.94821 7.32387 5.63604 5.63604C7.32387 3.94821 9.61305 3 12 3C14.3869 3 16.6761 3.94821 18.364 5.63604C20.0518 7.32387 21 9.61305 21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H18C17.4696 21 16.9609 20.7893 16.5858 20.4142C16.2107 20.0391 16 19.5304 16 19V16C16 15.4696 16.2107 14.9609 16.5858 14.5858C16.9609 14.2107 17.4696 14 18 14H21" stroke="#017CBA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    }
  ];

  return (
    <section className="bg-[#F9FAFB] py-[80px] w-full">
      <div className="max-w-[1280px] mx-auto px-[32px]">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-[32px] font-bold text-[#001D3D] mb-4">
            Why Choose EduPlatform?
          </h2>
          <p className="text-[#4F5B67] text-[18px] max-w-[800px] mx-auto leading-relaxed">
            Experience the perfect blend of technology and personalized learning designed for your success
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 justify-items-center">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="w-[280px] h-full min-h-[216px] bg-white rounded-[12px] p-[24px] shadow-[0_4px_4px_-2px_rgba(0,0,0,0.1),0_6px_10px_-4px_rgba(0,0,0,0.1)] flex flex-col items-center text-center transition-all hover:shadow-lg"
            >
              {/* Icon Box: 48x48 */}
              <div className="w-[48px] h-[48px] bg-[#E9F8FF] rounded-[16px] flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              
              <h3 className="text-[#001D3D] font-bold text-[18px] mb-2">
                {feature.title}
              </h3>
              
              <p className="text-[#64748B] text-[14px] leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseSection;