import React from 'react';
import { ArrowRight, Timer } from 'lucide-react';

const PromotionalBanner = () => {
  return (
    <section className="relative w-full min-h-[600px] md:h-[700px] flex items-center bg-[#080c14] overflow-hidden group">
      
      {/* === Background Image & Overlays === */}
      <div className="absolute inset-0 z-0">
        {/* New high-quality, atmospheric gym image */}
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Intense Gym Atmosphere" 
          className="w-full h-full object-cover object-center scale-105 group-hover:scale-100 transition-transform duration-700 ease-in-out"
        />
        {/* Strong Gradient Overlay to make text pop on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080c14] via-[#080c14]/90 to-transparent"></div>
        {/* Blue accent glow on the left */}
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-blue-900/30 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2"></div>
      </div>

      {/* === Main Content === */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16">
        <div className="max-w-xl">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-blue-600/20 border border-blue-500/40 backdrop-blur-md text-blue-300 px-4 py-2 rounded-full mb-8">
            <Timer size={18} />
            <span className="text-sm font-bold tracking-wider uppercase">Limited Time Offer</span>
          </div>

          {/* Massive Headline with Outline Effect */}
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none mb-6">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-white drop-shadow-2xl">
              30% OFF
            </span>
            <span 
              className="block text-4xl md:text-6xl text-transparent mt-2"
              style={{ WebkitTextStroke: '2px rgba(255, 255, 255, 0.3)' }}
            >
              ANNUAL PLAN
            </span>
          </h2>

          {/* Description */}
          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-10 border-l-4 border-blue-500 pl-6">
            Transform your body and mind. Lock in our best rate of the year and get unlimited access to state-of-the-art equipment, expert trainers, and all group classes.
          </p>

          {/* Call to Action Button */}
          <button className="relative overflow-hidden bg-blue-600 text-white px-10 py-5 rounded-sm font-bold tracking-widest uppercase group/btn hover:bg-blue-700 transition-colors shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:shadow-[0_0_50px_rgba(37,99,235,0.5)]">
            <span className="relative z-10 flex items-center gap-4">
              Claim Your Discount
              <ArrowRight size={24} className="group-hover/btn:translate-x-2 transition-transform duration-300" />
            </span>
          </button>

        </div>
      </div>
    </section>
  );
};

export default PromotionalBanner;