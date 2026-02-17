import React from 'react';

const courses = [
  {
    title: "School Tuition",
    desc: "Classes 4-12 covering CBSE, ICSE, and State syllabi",
    features: ["Interactive Live Classes", "Doubt Clearing Sessions", "Regular Assessments"],
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.6 10.2667V30.8" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4.4 26.4C4.01102 26.4 3.63796 26.2455 3.36291 25.9704C3.08786 25.6954 2.93333 25.3223 2.93333 24.9334V5.86669C2.93333 5.47771 3.08786 5.10465 3.36291 4.8296C3.63796 4.55455 4.01102 4.40002 4.4 4.40002H11.7333C13.2893 4.40002 14.7815 5.01812 15.8817 6.11833C16.9819 7.21854 17.6 8.71075 17.6 10.2667C17.6 8.71075 18.2181 7.21854 19.3183 6.11833C20.4185 5.01812 21.9107 4.40002 23.4667 4.40002H30.8C31.189 4.40002 31.562 4.55455 31.8371 4.8296C32.1121 5.10465 32.2667 5.47771 32.2667 5.86669V24.9334C32.2667 25.3223 32.1121 25.6954 31.8371 25.9704C31.562 26.2455 31.189 26.4 30.8 26.4H22C20.833 26.4 19.7139 26.8636 18.8887 27.6888C18.0636 28.5139 17.6 29.6331 17.6 30.8C17.6 29.6331 17.1364 28.5139 16.3113 27.6888C15.4861 26.8636 14.367 26.4 13.2 26.4H4.4Z" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    bgColor: "bg-[#3B82F6]" // Blue
  },
  {
    title: "College Tuition",
    desc: "BSc, BCom, BA, BTech and other degree programs",
    features: ["Subject Experts", "Practical Learning", "Project Guidance"],
    icon: (
      <svg width="33" height="18" viewBox="0 0 33 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M29.9476 10.1528C30.2102 10.037 30.433 9.84666 30.5884 9.60545C30.7439 9.36423 30.8252 9.0827 30.8222 8.79575C30.8193 8.50879 30.7322 8.22901 30.5718 7.99106C30.4113 7.7531 30.1846 7.56744 29.9197 7.45706L17.3489 1.7312C16.9668 1.55688 16.5516 1.46667 16.1316 1.46667C15.7116 1.46667 15.2964 1.55688 14.9143 1.7312L2.34495 7.4512C2.08383 7.56556 1.8617 7.75353 1.70572 7.99213C1.54974 8.23073 1.46667 8.50961 1.46667 8.79467C1.46667 9.07972 1.54974 9.3586 1.70572 9.5972C1.8617 9.8358 2.08383 10.0238 2.34495 10.1381L14.9143 15.8699C15.2964 16.0442 15.7116 16.1344 16.1316 16.1344C16.5516 16.1344 16.9668 16.0442 17.3489 15.8699L29.9476 10.1528Z" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    bgColor: "bg-[#A855F7]" // Purple
  },
  {
    title: "Entrance Coaching",
    desc: "NEET, JEE, KEAM, CUET preparation",
    features: ["Mock Tests", "Previous Year Papers", "Rank Prediction"],
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.6 32.2667C25.7002 32.2667 32.2667 25.7002 32.2667 17.6C32.2667 9.49984 25.7002 2.93335 17.6 2.93335C9.49984 2.93335 2.93335 9.49984 2.93335 17.6C2.93335 25.7002 9.49984 32.2667 17.6 32.2667Z" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.6 26.4C22.4601 26.4 26.4 22.4601 26.4 17.6C26.4 12.7399 22.4601 8.79999 17.6 8.79999C12.7399 8.79999 8.79999 12.7399 8.79999 17.6C8.79999 22.4601 12.7399 26.4 17.6 26.4Z" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.6 20.5334C19.2201 20.5334 20.5334 19.2201 20.5334 17.6C20.5334 15.98 19.2201 14.6667 17.6 14.6667C15.98 14.6667 14.6667 15.98 14.6667 17.6C14.6667 19.2201 15.98 20.5334 17.6 20.5334Z" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    bgColor: "bg-[#22C55E]" // Green
  },
  {
    title: "Government Exams",
    desc: "SSC, Bank, PSC, Railway exam preparation",
    features: ["Current Affairs", "Speed Training", "Interview Prep"],
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.6996 18.9053L24.9216 31.4101C24.9465 31.5573 24.9258 31.7087 24.8624 31.8438C24.7989 31.979 24.6957 32.0916 24.5666 32.1666C24.4374 32.2415 24.2884 32.2752 24.1396 32.2632C23.9907 32.2512 23.8491 32.1941 23.7336 32.0994L18.4829 28.1585C18.2295 27.9691 17.9215 27.8668 17.6051 27.8668C17.2887 27.8668 16.9808 27.9691 16.7273 28.1585L11.4679 32.0979C11.3525 32.1924 11.211 32.2495 11.0623 32.2615C10.9137 32.2736 10.7649 32.24 10.6358 32.1652C10.5067 32.0905 10.4035 31.9782 10.3399 31.8432C10.2763 31.7083 10.2554 31.5572 10.2799 31.4101L12.5004 18.9053" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.6 20.5333C22.4601 20.5333 26.4 16.5935 26.4 11.7333C26.4 6.87324 22.4601 2.93335 17.6 2.93335C12.7399 2.93335 8.8 6.87324 8.8 11.7333C8.8 16.5935 12.7399 20.5333 17.6 20.5333Z" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    bgColor: "bg-[#F97316]" // Orange
  },
  {
    title: "UPSC Coaching",
    desc: "Prelims, Mains, Interview, Optional subjects",
    features: ["Comprehensive Coverage", "Essay Writing", "Personality Dev"],
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.9576 4.79016C17.0209 4.67518 17.1139 4.5793 17.2269 4.51253C17.3399 4.44575 17.4688 4.41052 17.6 4.41052C17.7313 4.41052 17.8601 4.44575 17.9731 4.51253C18.0861 4.5793 18.1791 4.67518 18.2424 4.79016L22.572 13.0094C22.6753 13.1997 22.8194 13.3648 22.994 13.4928C23.1686 13.6208 23.3694 13.7086 23.582 13.7498C23.7945 13.791 24.0136 13.7847 24.2234 13.7312C24.4332 13.6778 24.6286 13.5785 24.7955 13.4406L31.0684 8.06669C31.1888 7.96875 31.3372 7.91155 31.4922 7.90331C31.6472 7.89507 31.8008 7.93623 31.9309 8.02086C32.0611 8.10548 32.161 8.22921 32.2163 8.37424C32.2716 8.51927 32.2795 8.67811 32.2388 8.82789L28.0823 23.8554C27.9974 24.1629 27.8146 24.4343 27.5616 24.6286C27.3086 24.8229 26.9991 24.9293 26.6801 24.9319H8.52134C8.2021 24.9297 7.8923 24.8233 7.63898 24.629C7.38566 24.4348 7.20265 24.1631 7.11774 23.8554L2.96267 8.82936C2.92197 8.67957 2.92985 8.52073 2.98517 8.37571C3.04049 8.23068 3.1404 8.10695 3.27052 8.02232C3.40064 7.93769 3.55426 7.89654 3.70926 7.90478C3.86426 7.91301 4.01265 7.97022 4.13307 8.06816L10.4045 13.442C10.5714 13.58 10.7668 13.6792 10.9766 13.7327C11.1864 13.7862 11.4055 13.7925 11.6181 13.7513C11.8306 13.7101 12.0314 13.6223 12.206 13.4943C12.3806 13.3662 12.5248 13.2011 12.628 13.0108L16.9576 4.79016Z" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7.33331 30.8H27.8666" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    bgColor: "bg-[#EF4444]" // Red
  },
  {
    title: "Skill Development",
    desc: "Professional skills and certification courses",
    features: ["Industry Relevant", "Hands-on Practice", "Certificate"],
    icon: (
      <svg width="36" height="36" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M39.4667 46.8V43.8667C39.4667 42.3107 38.8486 40.8185 37.7484 39.7183C36.6482 38.6181 35.156 38 33.6 38H24.8C23.2441 38 21.7519 38.6181 20.6517 39.7183C19.5514 40.8185 18.9333 42.3107 18.9333 43.8667V46.8" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M29.2 32.1334C32.4401 32.1334 35.0666 29.5068 35.0666 26.2667C35.0666 23.0266 32.4401 20.4 29.2 20.4C25.9599 20.4 23.3333 23.0266 23.3333 26.2667C23.3333 29.5068 25.9599 32.1334 29.2 32.1334Z" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M48.2666 46.8V43.8667C48.2657 42.5668 47.833 41.3041 47.0366 40.2767C46.2403 39.2494 45.1252 38.5156 43.8666 38.1907" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M39.4667 20.5907C40.7286 20.9138 41.8471 21.6477 42.6459 22.6768C43.4446 23.7058 43.8782 24.9714 43.8782 26.274C43.8782 27.5767 43.4446 28.8423 42.6459 29.8713C41.8471 30.9003 40.7286 31.6343 39.4667 31.9574" stroke="white" strokeWidth="2.93333" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    bgColor: "bg-[#14B8A6]" // Teal
  }
];

const Courses = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-[1216px] mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Comprehensive Learning Programs
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Choose from our wide range of courses designed to help you achieve your academic and career goals
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div 
              key={index} 
              className="group bg-white p-8 rounded-[24px] shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col items-start"
            >
              {/* Icon Container */}
              <div className={`w-12 h-12 ${course.bgColor} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {course.icon}
              </div>

              {/* Title & Desc */}
              <h3 className="text-xl font-bold text-slate-900 mb-3">{course.title}</h3>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                {course.desc}
              </p>

              {/* Feature List */}
              <ul className="space-y-3 mb-8 flex-grow">
                {course.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Action Button */}
             <button className="px-5 py-2 border border-slate-300 rounded-[10px] text-[#002B45] text-sm font-bold hover:bg-slate-50 hover:border-[#017CBA] transition-all duration-300">
    Explore Courses
  </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;