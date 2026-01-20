import React from 'react';
import ProductCard from './ProductCard';

const Gear = ({ items }) => {
  return (
    <div className="animate-fade-in">
       <div className="mb-8">
          <h2 className="text-3xl font-black text-white mb-2">GEAR & ACCESSORIES</h2>
          <p className="text-gray-400">Belts, straps, bags, and more.</p>
       </div>
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5 gap-x-6 gap-y-10">
          {items && items.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
       </div>
    </div>
  );
};
export default Gear;