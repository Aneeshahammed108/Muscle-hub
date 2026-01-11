import React from 'react';
import { User } from 'lucide-react';

const ProgramsSection = () => {
  const programs = [
    {
      title: "Strength Training",
      description: "Strength training involves the performance of physical exercises that are designed to improve endurance.",
      active: false
    },
    {
      title: "Strength Training",
      description: "Strength training involves the performance of physical exercises that are designed to improve endurance.",
      active: true // This marks the middle card to be highlighted
    },
    {
      title: "Strength Training",
      description: "Strength training involves the performance of physical exercises that are designed to improve endurance.",
      active: false
    }
  ];

  return (
    <section className="w-full bg-[#080c14] py-20 px-6 md:px-16">
      
      {/* Section Header */}
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold text-blue-600">
          Our Programs
        </h2>
        <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          The program includes a comprehensive training, nutrition, and supplement guide to help shed the fat.
        </p>
      </div>

      {/* Cards Container */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-center">
        {programs.map((program, index) => (
          <div
            key={index}
            className={`
              flex flex-col items-center text-center p-10 rounded-sm transition-transform duration-300
              ${program.active 
                ? 'bg-gradient-to-b from-blue-500 to-blue-700 scale-105 md:scale-110 shadow-2xl shadow-blue-900/40 z-10' 
                : 'bg-[#1a202c] hover:bg-[#232b3a] z-0'
              }
            `}
          >
            {/* Icon Container */}
            <div className={`
              w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-md
              ${program.active ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'}
            `}>
              {/* Using the User icon to match the screenshot, filled style */}
              <User size={28} strokeWidth={2.5} fill="currentColor" />
            </div>

            {/* Card Title */}
            <h3 className={`text-lg font-bold mb-4 ${program.active ? 'text-white' : 'text-blue-500'}`}>
              {program.title}
            </h3>

            {/* Card Description */}
            <p className={`text-xs leading-relaxed px-2 ${program.active ? 'text-blue-50 font-medium' : 'text-gray-400'}`}>
              {program.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProgramsSection;