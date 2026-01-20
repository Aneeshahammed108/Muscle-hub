"use client";
import React from "react";
import { ShoppingCart, Zap } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="group relative bg-[#0b0b0b] rounded-2xl overflow-hidden border border-white/10 hover:border-blue-600/50 transition-all duration-500">

      {/* IMAGE */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500" />

        {/* FLOATING ACTION BAR */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[85%]
                        bg-white/10 backdrop-blur-xl border border-white/20
                        rounded-full px-3 py-2
                        flex items-center justify-between
                        opacity-0 translate-y-6
                        group-hover:opacity-100 group-hover:translate-y-0
                        transition-all duration-500">

          {/* BUY NOW */}
          <button
            title="Buy Now"
            className="flex-1 flex items-center justify-center gap-2
                       text-white text-xs font-semibold
                       hover:text-blue-400 transition"
          >
            <Zap size={16} />
            BUY
          </button>

          {/* DIVIDER */}
          <div className="w-px h-5 bg-white/20 mx-2" />

          {/* ADD TO CART */}
          <button
            onClick={() => dispatch(addToCart(product))}
            title="Add to Cart"
            className="flex-1 flex items-center justify-center gap-2
                       text-white text-xs font-semibold
                       hover:text-blue-400 transition"
          >
            <ShoppingCart size={16} />
            CART
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-center justify-between mt-2">
          <span className="text-blue-500 font-bold text-sm">
            {product.price}
          </span>
          <span className="text-xs text-gray-400 flex items-center gap-1">
            ⭐ {product.rating}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
