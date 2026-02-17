import React from 'react';

// ഇമേജ് അസറ്റുകൾ
import courseImg1 from '../assets/co1.png';
import courseImg2 from '../assets/co2.png';
import courseImg3 from '../assets/co3.png';
import courseImg4 from '../assets/co4.png';

const PopularCourses = () => {
  const courses = [
    {
      id: 1,
      title: "Complete Mathematics for Class 10 CBSE",
      instructor: "Dr. Rajesh Kumar",
      price: "2,999",
      originalPrice: "8,999",
      rating: "4.8",
      reviews: "12,500",
      level: "Advanced",
      duration: "6 months",
      lessons: "180",
      discount: "44%",
      popular: true,
      image: courseImg1
    },
    {
      id: 2,
      title: "CBSE Class 12 Physics Complete Course",
      instructor: "Prof. Meera Sharma",
      price: "2,999",
      originalPrice: "4,999",
      rating: "4.7",
      reviews: "8,900",
      level: "Intermediate",
      duration: "4 months",
      lessons: "120",
      discount: "40%",
      popular: false,
      image: courseImg2
    },
    {
      id: 3,
      title: "UPSC Prelims & Mains Strategy 2024",
      instructor: "IAS Priya Joshi",
      price: "7,999",
      originalPrice: "12,999",
      rating: "4.9",
      reviews: "15,600",
      level: "Expert",
      duration: "12 months",
      lessons: "300",
      discount: "38%",
      popular: true,
      image: courseImg3
    },
    {
      id: 4,
      title: "SSC CGL Complete Preparation",
      instructor: "Amit Verma",
      price: "3,499",
      originalPrice: "5,999",
      rating: "4.6",
      reviews: "6,700",
      level: "Intermediate",
      duration: "5 months",
      lessons: "150",
      discount: "42%",
      popular: false,
      image: courseImg4
    }
  ];

  return (
    /* സെക്ഷൻ ബാക്ക്ഗ്രൗണ്ട് ലൈറ്റ് ആഷ് (#F9FAFB) */
    <section className="bg-[#F9FAFB] py-20 px-4">
      <div className="max-w-[1280px] mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-[#002B45] mb-4">Popular Courses</h2>
          <p className="text-slate-500 text-lg">Join thousands of students already learning with our top-rated courses</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 justify-items-center">
          {courses.map((course) => (
            <div 
              key={course.id} 
              className="bg-white flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2"
              style={{
                width: '280px',           // Fixed Width
                height: '489.6px',        // Fixed Height
                borderRadius: '12px',     // Radius
                boxShadow: '0px 4px 6px -4px rgba(0, 0, 0, 0.1), 0px 10px 15px -3px rgba(0, 0, 0, 0.1)' // Double Shadow
              }}
            >
              {/* ഇമേജ് സെക്ഷൻ */}
              <div className="relative h-[180px] w-full overflow-hidden">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                
                {/* OFF Badge - Size: 76px x 24.4px */}
                <div className="absolute top-3 left-3">
                  <span className="bg-[#017CBA] text-white text-[10px] font-bold flex items-center justify-center rounded-[10px] w-[76px] h-[24.4px]">
                    {course.discount} OFF
                  </span>
                </div>

                {/* Popular Badge - Size: 66.2px x 24.4px */}
                {course.popular && (
                  <div className="absolute top-3 right-3">
                    <span className="bg-[#FFB02E] text-white text-[10px] font-bold flex items-center justify-center rounded-[100px] w-[66.2px] h-[24.4px]">
                      Popular
                    </span>
                  </div>
                )}
              </div>

              {/* കാർഡ് ബോഡി */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-semibold text-slate-500 border border-slate-200 px-3 py-1 rounded-full bg-slate-50">
                    {course.level}
                  </span>
                  <div className="flex items-center gap-1 text-[13px] font-bold text-slate-700">
                    <span className="text-[#FFB02E]">★</span> 
                    {course.rating} 
                    <span className="text-slate-400 font-normal text-[11px]">({course.reviews})</span>
                  </div>
                </div>
                
                <h3 className="font-bold text-[#002B45] text-[17px] mb-2 leading-tight line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-sm text-slate-500 mb-4">{course.instructor}</p>

                <div className="flex items-center gap-15 text-slate-400 text-[12px] mb-5  mt-auto">
                  <span className="flex items-center gap-1">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7.99998 14.6666C11.6819 14.6666 14.6666 11.6818 14.6666 7.99992C14.6666 4.31802 11.6819 1.33325 7.99998 1.33325C4.31808 1.33325 1.33331 4.31802 1.33331 7.99992C1.33331 11.6818 4.31808 14.6666 7.99998 14.6666Z" stroke="#6B7280" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8 4V8L10.6667 9.33333" stroke="#6B7280" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    {course.duration}
  </span>
                  <span className="flex items-center gap-1.5">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 4.66675V14.0001" stroke="#6B7280" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M1.99998 12C1.82317 12 1.6536 11.9298 1.52858 11.8047C1.40355 11.6797 1.33331 11.5101 1.33331 11.3333V2.66667C1.33331 2.48986 1.40355 2.32029 1.52858 2.19526C1.6536 2.07024 1.82317 2 1.99998 2H5.33331C6.04056 2 6.71883 2.28095 7.21893 2.78105C7.71903 3.28115 7.99998 3.95942 7.99998 4.66667C7.99998 3.95942 8.28093 3.28115 8.78103 2.78105C9.28113 2.28095 9.9594 2 10.6666 2H14C14.1768 2 14.3464 2.07024 14.4714 2.19526C14.5964 2.32029 14.6666 2.48986 14.6666 2.66667V11.3333C14.6666 11.5101 14.5964 11.6797 14.4714 11.8047C14.3464 11.9298 14.1768 12 14 12H9.99998C9.46955 12 8.96084 12.2107 8.58577 12.5858C8.21069 12.9609 7.99998 13.4696 7.99998 14C7.99998 13.4696 7.78927 12.9609 7.41419 12.5858C7.03912 12.2107 6.53041 12 5.99998 12H1.99998Z" stroke="#6B7280" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {course.lessons} lessons
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl font-bold text-[#002B45]">₹{course.price}</span>
                  <span className="text-sm text-slate-400 line-through">₹{course.originalPrice}</span>
                </div>

                {/* Enroll Now ബട്ടൺ - പകുതി വിഡ്ത്ത് (104px) */}
                <button className="w-[104px] h-[40px] bg-[#017CBA] text-white rounded-[10px] font-bold text-[12px] hover:bg-[#006091] transition-all flex items-center justify-center">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <button className="px-10 py-3.5 border-2 border-[#017CBA] text-[#017CBA] rounded-[10px] font-bold text-sm hover:bg-blue-50 transition-all inline-flex items-center gap-2 group">
            View All Courses 
            <span className="transition-transform group-hover:translate-x-1 flex items-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.33331 8H12.6666" stroke="#017CBA" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M8 3.33325L12.6667 7.99992L8 12.6666" stroke="#017CBA" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default PopularCourses;