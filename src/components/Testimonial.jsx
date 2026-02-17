import React from 'react';

// ചിത്രങ്ങൾ ഇമ്പോർട്ട് ചെയ്യുന്നു
import PriyaImg from '../assets/p4.png';
import ArjunImg from '../assets/p1.png';
import SnehaImg from '../assets/p2.png';
import RahulImg from '../assets/p3.png';
import AnanyaImg from '../assets/p4.png';
import VikashImg from '../assets/p5.png';

const SuccessStories = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      rank: "NEET 2024 AIR 156",
      tag: "NEET",
      img: PriyaImg,
      review: "EduPlatform's NEET coaching was exceptional. The structured approach and regular mock tests helped me achieve my dream of getting into AIIMS."
    },
    {
      name: "Arjun Patel",
      rank: "JEE Advanced AIR 89",
      tag: "JEE",
      img: ArjunImg,
      review: "The doubt clearing sessions and personalized attention from teachers made all the difference. Highly recommend for JEE preparation."
    },
    {
      name: "Sneha Reddy",
      rank: "Class 12 CBSE - 98.2%",
      tag: "CBSE",
      img: SnehaImg,
      review: "The interactive classes and comprehensive study material helped me score excellent marks in my boards. The teachers are very supportive."
    },
    {
      name: "Rahul Kumar",
      rank: "UPSC CSE 2023 - Rank 45",
      tag: "UPSC",
      img: RahulImg,
      review: "EduPlatform's UPSC course is comprehensive with excellent current affairs coverage. The essay writing sessions were particularly helpful."
    },
    {
      name: "Ananya Singh",
      rank: "SSC CGL 2023 Selected",
      tag: "SSC",
      img: AnanyaImg,
      review: "The speed training and mock tests for SSC were exactly what I needed. The quantitative aptitude sessions boosted my confidence significantly."
    },
    {
      name: "Vikash Mehta",
      rank: "Banking PO - SBI",
      tag: "Banking",
      img: VikashImg,
      review: "The banking exam preparation course is well-structured with focus on reasoning and quantitative aptitude. Cleared SBI PO in first attempt!"
    }
  ];

  return (
    <section className="bg-white py-[80px] w-full font-sans">
      <div className="max-w-[1216px] mx-auto px-4">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-[40px] font-bold text-[#001D3D] mb-4">Success Stories</h2>
          <p className="text-slate-500 text-lg">Hear from our students who achieved their dreams with our guidance</p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((item, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-[12px] border border-[#F1F5F9] flex flex-col justify-between"
              style={{ 
                boxShadow: '0px 4px 6px -4px rgba(0,0,0,0.1), 0px 10px 15px -3px rgba(0,0,0,0.1)' 
              }} // Figma-യിലെ ഷാഡോ വാല്യൂസ്
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  {/* Quote Icon */}
                  <svg width="25" height="25" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21.3334 4C20.6261 4 19.9478 4.28095 19.4477 4.78105C18.9476 5.28115 18.6667 5.95942 18.6667 6.66667V14.6667C18.6667 15.3739 18.9476 16.0522 19.4477 16.5523C19.9478 17.0524 20.6261 17.3333 21.3334 17.3333C21.687 17.3333 22.0261 17.4738 22.2762 17.7239C22.5262 17.9739 22.6667 18.313 22.6667 18.6667V20C22.6667 20.7072 22.3857 21.3855 21.8856 21.8856C21.3855 22.3857 20.7073 22.6667 20 22.6667C19.6464 22.6667 19.3073 22.8071 19.0572 23.0572C18.8072 23.3072 18.6667 23.6464 18.6667 24V26.6667C18.6667 27.0203 18.8072 27.3594 19.0572 27.6095C19.3073 27.8595 19.6464 28 20 28C22.1218 28 24.1566 27.1571 25.6569 25.6569C27.1572 24.1566 28 22.1217 28 20V6.66667C28 5.95942 27.7191 5.28115 27.219 4.78105C26.7189 4.28095 26.0406 4 25.3334 4H21.3334Z" stroke="#020817" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6.66667 4C5.95942 4 5.28115 4.28095 4.78105 4.78105C4.28095 5.28115 4 5.95942 4 6.66667V14.6667C4 15.3739 4.28095 16.0522 4.78105 16.5523C5.28115 17.0524 5.95942 17.3333 6.66667 17.3333C7.02029 17.3333 7.35943 17.4738 7.60948 17.7239C7.85952 17.9739 8 18.313 8 18.6667V20C8 20.7072 7.71905 21.3855 7.21895 21.8856C6.71885 22.3857 6.04058 22.6667 5.33333 22.6667C4.97971 22.6667 4.64057 22.8071 4.39052 23.0572C4.14048 23.3072 4 23.6464 4 24V26.6667C4 27.0203 4.14048 27.3594 4.39052 27.6095C4.64057 27.8595 4.97971 28 5.33333 28C7.45507 28 9.4899 27.1571 10.9902 25.6569C12.4905 24.1566 13.3333 22.1217 13.3333 20V6.66667C13.3333 5.95942 13.0524 5.28115 12.5523 4.78105C12.0522 4.28095 11.3739 4 10.6667 4H6.66667Z" stroke="#020817" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="16" height="16" viewBox="0 0 20 20" fill="#FACC15">
                        <path d="M10 1L13 7L19 8L15 13L16 19L10 16L4 19L5 13L1 8L7 7L10 1Z" />
                      </svg>
                    ))}
                  </div>
                </div>

                <p className="text-[#475569] text-[16px] leading-relaxed italic mb-8">
                  "{item.review}"
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                <div className="flex items-center gap-3">
                  <img src={item.img} alt={item.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="text-[#001D3D] font-bold text-[15px]">{item.name}</h4>
                    <p className="text-slate-500 text-[13px]">{item.rank}</p>
                  </div>
                </div>
                {/* Category Tag */}
                <span className="bg-[#DBEAFE] text-[#017CBA] text-[11px] font-bold px-3 py-1 rounded-full">
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col items-center gap-6">
          <p className="text-slate-600 font-medium">Join thousands of successful students</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-[#017CBA] text-white px-8 py-[12.8px] rounded-[12px] font-bold hover:bg-[#016699] transition-all">
              Explore Courses
            </button>
            <button className="border-2 border-[#2563EB] text-[#017CBA] px-8 py-[12.8px] rounded-[12px] font-bold hover:bg-blue-50 transition-all">
              View All Success Stories
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;