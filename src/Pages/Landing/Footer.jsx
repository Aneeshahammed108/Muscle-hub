import React from 'react';
import { Twitter, Facebook, Instagram, Dribbble, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#080c14] text-white pt-24 pb-12 px-6 md:px-16 relative overflow-hidden">
      
      {/* Top Gradient Border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-600/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">

        {/* Column 1: Brand & Socials */}
        <div className="space-y-8">
          <div className="flex flex-col leading-none cursor-pointer group">
            <span className="text-3xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-300 tracking-tighter">UFC</span>
            <span className="text-sm font-bold tracking-[0.2em] text-gray-400 group-hover:text-white transition-colors">GYM</span>
          </div>

          <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-medium">
            Elevate your fitness journey with world-class equipment and expert coaching. Join the movement today.
          </p>

          <div className="flex space-x-4">
            {[Twitter, Facebook, Instagram, Dribbble].map((Icon, index) => (
              <a 
                key={index} 
                href="#" 
                className="w-10 h-10 rounded-full bg-[#1a202c] flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/20"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 tracking-wide">Quick Links</h3>
          <ul className="space-y-4">
            {['About Us', 'Our Experts', 'Services', 'Pricing Plan', 'Contact'].map((item) => (
              <li key={item}>
                <a href="#" className="text-gray-400 hover:text-blue-400 text-sm font-medium transition-all duration-300 flex items-center group">
                  <span className="w-0 overflow-hidden group-hover:w-2 transition-all duration-300 mr-0 group-hover:mr-2 h-[1px] bg-blue-400"></span>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Programs */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 tracking-wide">Programs</h3>
          <ul className="space-y-4">
            {['Strength Training', 'Body Building', 'Weight Loss', 'CrossFit', 'Yoga'].map((item) => (
              <li key={item}>
                <a href="#" className="text-gray-400 hover:text-blue-400 text-sm font-medium transition-all duration-300 flex items-center group">
                   <span className="w-0 overflow-hidden group-hover:w-2 transition-all duration-300 mr-0 group-hover:mr-2 h-[1px] bg-blue-400"></span>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Newsletter Teaser */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 tracking-wide">Get In Touch</h3>
          <p className="text-gray-400 text-sm mb-4">
            Have questions? We are here to help you achieve your goals.
          </p>
          <a href="#" className="inline-flex items-center text-blue-500 font-bold text-sm hover:text-blue-400 transition-colors">
            Contact Support <ArrowUpRight size={16} className="ml-1" />
          </a>
          
          <div className="mt-8">
            <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-2">Location</p>
            <p className="text-gray-300 text-sm">123 Fitness Blvd, Los Angeles, CA</p>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-800/50 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>© 2024 UFC GYM. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;