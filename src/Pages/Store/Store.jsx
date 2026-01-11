import React from 'react';
import { ShoppingBag, Star, ArrowRight, Zap, Filter } from 'lucide-react';

const Store = () => {
  // Mock Data for Products
  const products = [
    {
      id: 1,
      name: "Pro Series Whey Isolate",
      category: "Supplements",
      price: "$59.99",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=800&auto=format&fit=crop&q=80",
      tag: "Best Seller"
    },
    {
      id: 2,
      name: "Stealth Performance Tee",
      category: "Apparel",
      price: "$34.99",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&auto=format&fit=crop&q=80",
      tag: "New Arrival"
    },
    {
      id: 3,
      name: "Adjustable Dumbbell Set",
      category: "Equipment",
      price: "$299.99",
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=800&auto=format&fit=crop&q=80",
      tag: null
    },
    {
      id: 4,
      name: "Nitric Oxide Pre-Workout",
      category: "Supplements",
      price: "$44.99",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=800&auto=format&fit=crop&q=80",
      tag: "High Stim"
    },
    {
      id: 5,
      name: "Compression Leggings",
      category: "Apparel",
      price: "$49.99",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800&auto=format&fit=crop&q=80",
      tag: null
    },
    {
      id: 6,
      name: "Tactical Gym Bag",
      category: "Gear",
      price: "$89.99",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
      tag: "Limited Edition"
    }
  ];

  return (
    <div className="w-full pt-20 bg-[#030303] text-white font-sans min-h-screen">
      
      {/* Hero Banner */}
      <section className="relative w-full h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          {/* UPDATED IMAGE URL HERE */}
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Store Hero" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/50 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl px-6">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
            EQUIP <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-white">YOURSELF.</span>
          </h1>
          <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">
            Premium gear, supplements, and apparel designed for the elite athlete.
          </p>
          <button className="bg-white text-black px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-blue-600 hover:text-white transition-all">
            Shop New Arrivals
          </button>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
            {['All', 'Supplements', 'Apparel', 'Equipment', 'Gear'].map((cat, idx) => (
              <button 
                key={idx}
                className={`px-6 py-2 rounded-full border border-white/10 text-sm font-bold uppercase tracking-wide transition-all whitespace-nowrap
                  ${idx === 0 ? 'bg-blue-600 border-blue-600 text-white' : 'hover:bg-white/10 hover:border-white/30 text-gray-400'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-2 text-gray-400 cursor-pointer hover:text-white transition">
            <Filter size={18} />
            <span className="text-sm font-bold uppercase">Filter</span>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group relative bg-[#0a0a0a] rounded-2xl overflow-hidden border border-white/5 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-2">
              
              {/* Image Container */}
              <div className="h-80 w-full overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>

                {/* Badge */}
                {product.tag && (
                  <div className="absolute top-4 left-4 bg-blue-600/90 backdrop-blur-sm px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest text-white shadow-lg">
                    {product.tag}
                  </div>
                )}

                {/* Quick Add Button (appears on hover) */}
                <button className="absolute bottom-4 right-4 bg-white text-black p-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl hover:bg-blue-500 hover:text-white">
                  <ShoppingBag size={20} />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs text-blue-500 font-bold uppercase tracking-wider">{product.category}</span>
                  <div className="flex items-center gap-1 text-yellow-500 text-xs font-bold">
                    <Star size={12} fill="currentColor" />
                    {product.rating}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{product.name}</h3>
                
                <div className="flex justify-between items-center mt-4 border-t border-white/10 pt-4">
                  <span className="text-xl font-bold text-white">{product.price}</span>
                  <button className="text-xs text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1 group-hover:text-white transition-colors">
                    Details <ArrowRight size={14} />
                  </button>
                </div>
              </div>
              
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-20 text-center">
          <button className="border border-white/20 px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
            Load More Products
          </button>
        </div>

      </div>

    </div>
  );
};

export default Store;