import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full max-w-[1540px] mx-auto bg-[#111827] text-white py-16 px-6 md:px-20 font-sans">
      
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand & Socials */}
       <div className="space-y-6">
          <div className="flex items-center gap-2">
            {/* Box illatha Direct Blue Icon - Exactly like image_159765 */}
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
              <path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
            <span className="text-2xl font-bold tracking-tight">EduPlatform</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-[280px]">
            Empowering students with quality education through comprehensive online tuition and coaching programs.
          </p>
          <div className="flex gap-4 text-slate-400">
            <Facebook size={20} className="hover:text-white cursor-pointer transition-colors" />
            <Twitter size={20} className="hover:text-white cursor-pointer transition-colors" />
            <Instagram size={20} className="hover:text-white cursor-pointer transition-colors" />
            <Youtube size={20} className="hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
          <ul className="space-y-4 text-slate-400 text-sm">
            {['School Tuition', 'College Tuition', 'Entrance Coaching', 'Government Exams', 'UPSC Coaching'].map((link) => (
              <li key={link} className="hover:text-white cursor-pointer transition-colors">{link}</li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Support</h3>
          <ul className="space-y-4 text-slate-400 text-sm">
            {['Help Center', 'FAQ', 'Contact Us', 'Privacy Policy', 'Terms of Service'].map((link) => (
              <li key={link} className="hover:text-white cursor-pointer transition-colors">{link}</li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-blue-500" />
              <span>support@eduplatform.com</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-blue-500" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-blue-500" />
              <span>Mumbai, Maharashtra, India</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>© 2024 EduPlatform. All rights reserved. | Designed for Excellence in Education</p>
      </div>
    </footer>
  );
};

const GraduationCapIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

export default Footer;