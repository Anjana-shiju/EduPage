import React from 'react';

const AppSection = () => {
  return (
    /* Full Section: 1440px width, 80px Top/Bottom Padding */
    /* Background Gradient: #017CBA to #DB0082 */
    <section className="w-full max-w-[1640px] mx-auto py-20 bg-gradient-to-r from-[#017CBA] to-[#DB0082] overflow-hidden text-white font-sans flex flex-col items-center">
      
      {/* Inner Container: 1216px width */}
      {/* Gap control: gap-12 or gap-24 for responsiveness */}
      <div className="w-full max-w-[1216px] flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-60 px-6 md:px-0">
        
        {/* Left Side: Content - max-w set cheythathu gap feel cheyyaan aanu */}
        <div className="w-full max-w-[580px] space-y-6">
          <h1 className="text-4xl md:text-[40px] font-bold leading-tight">
            Take Your Learning <br /> Anywhere with Our App
          </h1>
          <p className="text-lg opacity-90">
            Download the EduPlatform mobile app and access all your courses, live classes, and study materials on the go.
          </p>
          
          <ul className="space-y-3">
            {['Offline video downloads', 'Push notifications for classes', 'Interactive practice tests', 'Progress tracking & analytics'].map((item, index) => (
              <li key={index} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                <span className="opacity-90">{item}</span>
              </li>
            ))}
          </ul>

          {/* Rating Section */}
          <div className="flex items-center gap-2 pt-2">
           <StarIcon stroke="#FACC15" fill="none" size={20} />
            <span className="text-sm font-medium">4.8/5 on App Store & Play Store</span>
          </div>

          {/* Buttons: Fixed Size 165x44 */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="flex items-center justify-center gap-2 bg-black text-white w-[165px] h-[44px] rounded-lg border border-gray-700 hover:bg-zinc-900 transition">
             <DownloadIcon stroke="#FFFFFF" size={18} />
              <div className="text-left leading-none">
                <p className="text-[9px] uppercase">Download on the</p>
                <p className="text-[13px] font-bold">App Store</p>
              </div>
            </button>
            <button className="flex items-center justify-center gap-2 bg-black text-white w-[165px] h-[44px] rounded-lg border border-gray-700 hover:bg-zinc-900 transition">
              <DownloadIcon stroke="#FFFFFF" size={18} />
              <div className="text-left leading-none">
                <p className="text-[9px] uppercase">Get it on</p>
                <p className="text-[13px] font-bold">Google Play</p>
              </div>
            </button>
          </div>
        </div>

        {/* Right Side: Phone Mockup - 256x384px */}
        <div className="relative mt-12 md:mt-0 flex-shrink-0">
          <div 
            className="w-[226px] h-[354px] bg-[#111827] rounded-[24px] p-[8px] relative overflow-hidden flex flex-col shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]"
          >
            {/* Inner Phone Screen */}
            <div className="w-full h-full bg-white rounded-[18px] p-4 text-slate-800">
              <div className="flex justify-between items-center text-[10px] mb-4 text-slate-400">
                <span>9:41</span>
                <span>...</span>
              </div>
              
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-lg leading-none">EduPlatform</h2>
                <div className="w-4 h-5 border-2 border-blue-500 rounded-sm"></div>
              </div>

              <div className="space-y-3">
                <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                  <p className="text-blue-600 font-bold text-[11px]">Live Class Starting</p>
                  <p className="text-slate-500 text-[10px]">Mathematics - 10:00 AM</p>
                </div>
                <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                  <p className="text-slate-800 font-bold text-[11px]">Today's Practice</p>
                  <p className="text-slate-500 text-[10px]">5 questions remaining</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                  <p className="text-green-600 font-bold text-[11px]">Test Results</p>
                  <p className="text-slate-500 text-[10px]">Score: 85/100</p>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Figma Elements */}
          <div className="absolute -top-12 -right-15 bg-[#FACC15] p-2 rounded-full shadow-lg border-2 border-transparent">
             <StarIcon />
          </div>
          {/* Green Download Icon: Bottom Left with small offset */}
          <div className="absolute -bottom-10 -left-15 bg-[#4ade80] p-2.5 rounded-full shadow-lg border-2 border-white flex items-center justify-center">
             <DownloadIcon color="white" size={18} />
          </div>
        </div>

      </div>
    </section>
  );
};

/* --- Icons --- */

const DownloadIcon = ({ size = 24, stroke = "#166534" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 10L12 15L17 10" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 15V3" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* --- Updated Star Icon --- */
const StarIcon = ({ size = 24, stroke = "#854D0E" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.525 2.29489C11.5688 2.20635 11.6365 2.13183 11.7204 2.07972C11.8044 2.02761 11.9012 2 12 2C12.0988 2 12.1956 2.02761 12.2795 2.07972C12.3634 2.13183 12.4311 2.20635 12.475 2.29489L14.785 6.97389C14.9371 7.28186 15.1618 7.5483 15.4396 7.75035C15.7174 7.95239 16.0401 8.08401 16.38 8.13389L21.546 8.88989C21.6439 8.90408 21.7358 8.94537 21.8115 9.00909C21.8871 9.07282 21.9434 9.15644 21.974 9.2505C22.0046 9.34456 22.0082 9.4453 21.9846 9.54133C21.9609 9.63736 21.9108 9.72485 21.84 9.79389L18.104 13.4319C17.8576 13.672 17.6732 13.9684 17.5668 14.2955C17.4604 14.6227 17.435 14.9708 17.493 15.3099L18.375 20.4499C18.3922 20.5477 18.3817 20.6485 18.3445 20.7406C18.3073 20.8327 18.2449 20.9125 18.1645 20.9709C18.0841 21.0293 17.9889 21.0639 17.8898 21.0708C17.7907 21.0777 17.6917 21.0566 17.604 21.0099L12.986 18.5819C12.6817 18.4221 12.3431 18.3386 11.9995 18.3386C11.6558 18.3386 11.3173 18.4221 11.013 18.5819L6.39597 21.0099C6.3083 21.0563 6.20937 21.0772 6.11042 21.0701C6.01147 21.0631 5.91649 21.0285 5.83626 20.9701C5.75604 20.9118 5.6938 20.8321 5.65662 20.7401C5.61945 20.6482 5.60883 20.5476 5.62597 20.4499L6.50697 15.3109C6.56516 14.9716 6.53995 14.6233 6.43351 14.2959C6.32706 13.9686 6.14258 13.672 5.89597 13.4319L2.15997 9.79489C2.08856 9.72593 2.03796 9.63829 2.01393 9.54197C1.9899 9.44565 1.99341 9.34451 2.02405 9.25008C2.05469 9.15566 2.11124 9.07174 2.18725 9.00788C2.26326 8.94402 2.35567 8.90279 2.45397 8.88889L7.61897 8.13389C7.95923 8.08439 8.28236 7.95295 8.56055 7.75088C8.83875 7.54881 9.06367 7.28216 9.21597 6.97389L11.525 2.29489Z" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default AppSection;