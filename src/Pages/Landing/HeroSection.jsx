import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen bg-[#080c14] overflow-hidden flex items-center">
      
      {/* Background Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Column: Text Content */}
        {/* Added 'pt-20' to account for the navbar space so text looks centered visually */}
        <div className="w-full md:w-1/2 space-y-8 flex flex-col justify-center pt-20">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1]">
            Find a <span className="text-blue-600">Better</span> <br />
            Platform For Review
          </h1>
          
          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-lg">
            A gym is a place with a number of equipments and machines used by the people to do
            exercises. Gymnastic apparatuses such as tennis-balls area are used as exercises.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded shadow-lg hover:shadow-blue-600/50 transition-all transform hover:-translate-y-0.5">
              Get Started Now
            </button>
            <button className="px-8 py-3 border border-gray-600 text-gray-300 font-semibold rounded hover:bg-white/5 hover:text-white transition-colors">
              Learn More
            </button>
          </div>

          {/* Stats Section */}
          <div className="flex items-center gap-12 pt-8">
            <div>
              <h3 className="text-3xl font-bold text-white">140+</h3>
              <p className="text-[10px] tracking-wider text-gray-400 mt-1 uppercase">Expert Coaches</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white">978+</h3>
              <p className="text-[10px] tracking-wider text-gray-400 mt-1 uppercase">Members Joined</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white">50+</h3>
              <p className="text-[10px] tracking-wider text-gray-400 mt-1 uppercase">Fitness Programs</p>
            </div>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="w-full md:w-1/2 h-full flex items-center justify-end relative">
          <div className="relative w-full max-w-lg aspect-square md:aspect-auto h-[60%] md:h-[80%] flex items-center">
             <img 
               src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop" 
               alt="Bodybuilder lifting weights" 
               className="object-cover w-full h-full rounded-lg shadow-2xl"
               style={{
                 maskImage: 'linear-gradient(to left, black 60%, transparent 100%)',
                 WebkitMaskImage: 'linear-gradient(to left, black 60%, transparent 100%)'
               }}
             />
             {/* Overlay to ensure smooth fade into background */}
             <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-transparent to-transparent opacity-40"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;