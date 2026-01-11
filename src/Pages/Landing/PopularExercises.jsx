import React from 'react';
import { ArrowRight } from 'lucide-react';

const PopularExercises = () => {
  // Data for the 6 cards
  const exercises = [
    {
      id: 1,
      title: "Treadmill",
      calories: "250 est calories",
      description: "A treadmill is a device generally used for walking, running, or climbing while staying in the same place.",
      image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      title: "Running",
      calories: "400 est calories",
      description: "Running is a method of terrestrial locomotion allowing humans and other animals to move rapidly on foot.",
      image: "https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      title: "Lifting",
      calories: "350 est calories",
      description: "Bending while lifting causes several problems for the back. It adds the weight of the upper body.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 4,
      title: "Yoga",
      calories: "200 est calories",
      description: "Yoga involves physical, mental, and spiritual practices or disciplines that originated in ancient India.",
      // FIXED: Replaced broken image URL with a working one
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 5,
      title: "Cycling",
      calories: "300 est calories",
      description: "Cycling, also called bicycling or biking, is the use of bicycles for transport, recreation, exercise or sport.",
      image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 6,
      title: "PushUps",
      calories: "150 est calories",
      description: "A conditioning exercise performed in a prone position by raising and lowering the body with the straightening of arms.",
      image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section className="relative w-full bg-[#080c14] py-16 px-6 md:px-12 overflow-hidden">
      
      {/* Optional Background Texture/Image for the whole section */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000" 
          alt="Gym Background" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Changed max-w-7xl to max-w-6xl for better laptop fit */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex justify-center mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600">
            Popular Exercises
          </h2>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exercises.map((exercise) => (
            <div 
              key={exercise.id} 
              // Adjusted height breakpoints for better fit on laptops (lg:h-72)
              className="group relative h-64 md:h-72 lg:h-72 w-full overflow-hidden rounded-sm cursor-pointer shadow-lg hover:shadow-blue-900/20 transition-all"
            >
              {/* Image Layer (Visible by default) */}
              <img
                src={exercise.image}
                alt={exercise.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay Layer (Appears on Hover) */}
              <div className="absolute inset-0 bg-[#1a202c]/95 flex flex-col items-center justify-center text-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                
                {/* Calories Tag */}
                <span className="text-blue-500 text-xs font-bold tracking-wide mb-2 uppercase">
                  {exercise.calories}
                </span>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                  {exercise.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-xs leading-relaxed mb-4 line-clamp-3">
                  {exercise.description}
                </p>

                {/* Arrow Icon */}
                <div className="text-blue-500 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                  <ArrowRight size={24} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularExercises;