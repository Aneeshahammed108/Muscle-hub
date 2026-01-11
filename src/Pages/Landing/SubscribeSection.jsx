import React from 'react';
import { Mail } from 'lucide-react';

const SubscribeSection = () => {
  return (
    <section className="w-full bg-[#080c14] py-24 px-6 md:px-16 overflow-hidden">
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-10 items-center">
        
        {/* Left: Image Section */}
        <div className="relative h-[400px] lg:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/20 group">
          <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&auto=format&fit=crop&q=80" 
            alt="Athlete Training" 
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          {/* Text Overlay on Image */}
          <div className="absolute bottom-0 left-0 p-8 z-20 bg-gradient-to-t from-black/90 to-transparent w-full">
            <p className="text-white font-bold text-lg">Consistency is key.</p>
            <p className="text-blue-400 text-sm">Join 15,000+ members</p>
          </div>
        </div>

        {/* Right: Content Section */}
        <div className="flex flex-col justify-center space-y-8 py-10 lg:pl-10">
          
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 bg-blue-600/20 rounded-lg text-blue-500">
                <Mail size={24} />
              </div>
              <span className="text-blue-500 font-bold tracking-wider uppercase text-sm">Newsletter</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Unlock Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-300">Potential</span>
            </h2>
            
            <p className="text-gray-400 text-base leading-relaxed max-w-md">
              Subscribe to our weekly newsletter for exclusive workout tips, nutrition guides, and get <span className="text-white font-bold">10% OFF</span> your first month.
            </p>
          </div>

          {/* Modern Input Field */}
          <form className="w-full max-w-md space-y-4">
            <div className="relative">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full bg-[#1a202c] border border-gray-700 text-white px-6 py-4 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-500"
              />
            </div>
            <button 
              type="button"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-blue-600/30 transition-all transform hover:-translate-y-1"
            >
              Subscribe Now
            </button>
          </form>

          <p className="text-gray-500 text-xs">
            We respect your privacy. Unsubscribe at any time.
          </p>

        </div>

      </div>
    </section>
  );
};

export default SubscribeSection;