import React from 'react';

const ServicesSection = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-end overflow-hidden bg-[#080c14]">
      
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/gym-services.jpg" 
          alt="Gym Background with Trainer" 
          className="w-full h-full object-cover object-center md:object-left"
        />
        
        {/* Gradient Overlay: Adjusted to make text more readable on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/50 to-[#080c14] md:via-black/30 md:to-[#080c14] z-10"></div>
      </div>

      {/* Content Container (Right Side) */}
      {/* Added 'py-20' for vertical breathing room and increased 'md:pr-24' to pull text off the edge */}
      <div className="relative z-20 w-full md:w-1/2 px-6 py-20 md:pr-24 lg:pr-32 flex flex-col items-end text-right justify-center h-full">
        
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-500 mb-6">
          Popular Exercises
        </h2>
        
        <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-md mb-6 font-medium">
          A gymnasium, also known as a gym, is a covered location for athletics. 
          The word is derived from the ancient Greek term gymnasion. 
          They are commonly found in athletic and fitness centres, and as activity 
          and learning spaces in educational institutions.
        </p>

        <a href="#read-more" className="text-blue-600 text-sm font-bold italic mb-12 hover:underline cursor-pointer">
          Read More
        </a>

        {/* Menu Items List */}
        <div className="w-full max-w-xs flex flex-col space-y-8">
          
          <div className="flex flex-col items-end group cursor-pointer">
            <span className="text-sm font-bold tracking-widest text-white group-hover:text-blue-500 transition mb-3 uppercase">
              Nutritionist
            </span>
            <div className="w-full h-[2px] bg-blue-900/50 group-hover:bg-blue-500 transition duration-300"></div>
          </div>

          <div className="flex flex-col items-end group cursor-pointer">
            <span className="text-sm font-bold tracking-widest text-white group-hover:text-blue-500 transition mb-3 uppercase">
              Group Trainings
            </span>
            <div className="w-full h-[2px] bg-blue-900/50 group-hover:bg-blue-500 transition duration-300"></div>
          </div>

          <div className="flex flex-col items-end group cursor-pointer">
            <span className="text-sm font-bold tracking-widest text-white group-hover:text-blue-500 transition mb-3 uppercase">
              Physiotherapist
            </span>
            <div className="w-full h-[2px] bg-blue-900/50 group-hover:bg-blue-500 transition duration-300"></div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ServicesSection;