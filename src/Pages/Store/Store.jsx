"use client";
import React, { useState, useEffect, useMemo } from "react";
import { Search, X } from "lucide-react";

import ProductCard from "./ProductCard";

/* =====================================================
   DATA (FULL – UNCHANGED)
===================================================== */
const SUPPLEMENTS_CUSTOM = [
  { name: "Melatonin Sleep Gummies", image: "/images/supplement/slumber-pet.jpg", tag: "Sleep" },
  { name: "Multivitamin for Men", image: "/images/supplement/on-gold-standard.jpg", tag: "Vitamins" },
  { name: "Probiotic Boost Capsules", image: "/images/supplement/friska-keto.jpg", tag: "Digestive Health" },
  { name: "Pure Himalayan Shilajit Resin", image: "/images/supplement/essencraft-shilajit.jpg", tag: "Ayurvedic" },
  { name: "Omega & Softgel Capsules", image: "/images/supplement/Look for third-party testing  Check ingredient….jpg", tag: "Wellness" },
  { name: "Perfect Amino Tablets", image: "/images/supplement/bodyhealth-amino.jpg", tag: "Recovery" },
  { name: "Plant-Based No Whey Protein", image: "/images/supplement/rocka-no-whey.jpg", tag: "Protein" },
  { name: "Plant Protein – Banana Bread", image: "/images/supplement/Rocka Nutrition NO WHEY veganes Proteinpulver….jpg", tag: "Protein" },
  { name: "Turmeric Curcumin Capsules", image: "/images/supplement/aurbeda-turmeric.jpg", tag: "Ayurvedic" },
  { name: "Advanced Creatine 5000", image: "/images/supplement/muscletech-nitro.jpg", tag: "Strength" },
  { name: "Advanced Creatine Monohydrate", image: "/images/supplement/Unlock your product's potential with my 3D….jpg", tag: "Strength" },
  { name: "Keto Boost Enzyme Support", image: "/images/supplement/Step into the world of modern wellness with….jpg", tag: "Keto" },
  { name: "Women’s Daily Multivitamins", image: "/images/supplement/vitamins-women.jpg", tag: "Vitamins" },
  { name: "Fat Loss & Cutting Stack", image: "/images/supplement/The 16 Best Supplements for Cutting in 2022.jpg", tag: "Fat Loss" },
  { name: "Advanced Sports Nutrition Capsules", image: "/images/supplement/Social Media - Fibrafort Suplementos (4) _ Images….jpg", tag: "Nutrition" },
  { name: "High Energy Sports Nutrition", image: "/images/supplement/A high-energy sports nutrition packaging design….jpg", tag: "Performance" },
  { name: "Protein Jar Supplement", image: "/images/supplement/The Protein Jar Mockup is a versatile and….jpg", tag: "Protein" },
  { name: "BRUTE Advanced Protein", image: "/images/supplement/BRUTE is a protein powder that is designed to help….jpg", tag: "Protein" },
  { name: "Tier 1 Pre-Workout Formula", image: "/images/supplement/Pro-science _ bro-science for @tier1supplements 🔬….jpg", tag: "Pre-Workout" },
  { name: "Hydration & Electrolyte Formula", image: "/images/supplement/Professional packaging design with technical….jpg", tag: "Hydration" }
];

const CUSTOM_APPAREL_IMAGES = [
  { name: "Eat Sleep Train Repeat Oversized Tee", image: "/images/apparel/eat-sleep-train-repeat.jpg", tag: "Best Seller" },
  { name: "GymRat Graphic Oversized Tee", image: "/images/apparel/gymrat-graphic-tee.jpg", tag: "Trending" },
  { name: "Titan Premium Training Tee (Blue)", image: "/images/apparel/titan-blue-tee.jpg", tag: "Popular" },
  { name: "Black Compression Performance Tee", image: "/images/apparel/black-compression-shirt.jpg", tag: "Performance" },
  { name: "Back Strength Training Tee", image: "/images/apparel/back-lat-pulldown-tee.jpg", tag: "Athlete Pick" },
  { name: "Workout Mythology Graphic Tee", image: "/images/apparel/work-out-graphic-tee.jpg", tag: "Limited" },
  { name: "Keep Pushing Gymish Tee", image: "/images/apparel/keep-pushing-black-tee.jpg", tag: "Motivation" },
  { name: "Lyft Minimal Black Tee", image: "/images/apparel/lyft-black-tee.jpg", tag: "Minimal" },
  { name: "Discipline Hard Work Statement Tee", image: "/images/apparel/discipline-hard-work-tee.jpg", tag: "Discipline" },
  { name: "Battles Are Won Hoodie", image: "/images/apparel/battles-are-never-surrender-hoodie.jpg", tag: "Premium" },
  { name: "Beach Training Performance Shorts", image: "/images/apparel/beach-white-shorts.jpg", tag: "New Arrival" },
  { name: "Black Flame Street Joggers", image: "/images/apparel/black-flame-joggers.jpg", tag: "Best Seller" },
  { name: "Wide Fit Premium Joggers (Grey)", image: "/images/apparel/grey-black-wide-joggers.jpg", tag: "Trending" },
  { name: "Classic Dual Stripe Track Pants (White)", image: "/images/apparel/white-stripe-trackpants.jpg", tag: "Athlete Pick" },
  { name: "Relaxed Fit Essential Sweatpants (Grey)", image: "/images/apparel/grey-relaxed-sweatpants.jpg", tag: "Comfort" },
  { name: "Indoor Training Joggers", image: "/images/apparel/home-gym-joggers.jpg", tag: "Lifestyle" },
  { name: "Elite Athletic Fit Pants (Taupe)", image: "/images/apparel/taupe-athletic-pants.jpg", tag: "Premium" },
  { name: "Black Tribal Graphic Joggers", image: "/images/apparel/black-tribal-joggers.jpg", tag: "Limited" },
  { name: "Blue Lightweight Athletic Track Pants", image: "/images/apparel/blue-athletic-trackpants.jpg", tag: "Performance" },
  { name: "Black FlexCore Performance Joggers", image: "/images/apparel/Black FlexCore Performance Joggers.jpg", tag: "Performance" }
];

const CUSTOM_GEAR_IMAGES = [
  { name: "Knee & Shin Guard Pads", image: "/images/gear/Features_ Knee-shin pads ideal for all-mountain….jpg", tag: "Protection" },
  { name: "Grip Strengthener Kit", image: "/images/gear/FitBeast Grip Strengthener Forearm Strengthener….jpg", tag: "Strength" },
  { name: "Tactical Gym Backpack", image: "/images/gear/Get ready to hit the gym with a durable and….jpg", tag: "Utility" },
  { name: "Training Gloves", image: "/images/gear/Innovative Palm Design Maximizes Your Grip_ We….jpg", tag: "Grip" },
  { name: "Gym Weight Keychains", image: "/images/gear/Introducing our 3D Printed Gym Weight Key Chains….jpg", tag: "Accessories" },
  { name: "Gymreapers Strength Kit", image: "/images/gear/The Gymreapers Strength Kit includes our top-rated….jpg", tag: "Best Seller" },
  { name: "Combat Training Set", image: "/images/gear/Unleash your inner fighter with this complete….jpg", tag: "Combat" },
  { name: "Eva Athletic Shaker Bottle", image: "/images/gear/Unstoppable energy, every workout ⚡ #evaathletic….jpg", tag: "Hydration" },
  { name: "Nike Everyday Training Socks", image: "/images/gear/Upgrade your everyday style with the best Nike….jpg", tag: "Lifestyle" },
  { name: "Weightlifting Belt & Straps", image: "/images/gear/Weight Lifting Belt Strap Neoprene Gym Fitness….jpg", tag: "Support" },
  { name: "Protein Gym Bottle", image: "/images/gear/#Protein #Preworkout #Nowhisks #Gymbottle….jpg", tag: "Hydration" },
  { name: "Weight Vest", image: "/images/gear/6lb_8lb_12lb_16lb_20lb_25lb_30lb Weight Vest with….jpg", tag: "Strength" },
  { name: "Resistance Band Set", image: "/images/gear/Alllvocles Resistance Band, Pull Up Bands, Pull Up….jpg", tag: "Resistance" },
  { name: "Everlast MMA Gloves", image: "/images/gear/Amazon_com _ Everlast Train Advanced MMA 7-Ounce….jpg", tag: "Combat" },
  { name: "Battle Shaker Bottle", image: "/images/gear/BATTLE OF THE BOTTLES ⚔️ It’s time to pick! When….jpg", tag: "Hydration" },
  { name: "Speed Jump Rope", image: "/images/gear/Crush cardio anywhere 🏃‍♀️💥 This tangle-free….jpg", tag: "Cardio" }
];

const Store = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [inventory, setInventory] = useState({ supplements: [], apparel: [], gear: [] });

  useEffect(() => {
    const price = (min, max) => `$${(Math.random() * (max - min) + min).toFixed(2)}`;

    setInventory({
      supplements: SUPPLEMENTS_CUSTOM.map((s, i) => ({ id: `sup-${i}`, category: "Supplements", ...s, price: price(19, 129), rating: "4.6" })),
      apparel: CUSTOM_APPAREL_IMAGES.map((a, i) => ({ id: `app-${i}`, category: "Apparel", ...a, price: price(29, 99), rating: "4.7" })),
      gear: CUSTOM_GEAR_IMAGES.map((g, i) => ({ id: `gear-${i}`, category: "Gear", ...g, price: price(15, 149), rating: "4.5" }))
    });
  }, []);

  const allItems = useMemo(() => {
    let items =
      activeCategory === "All"
        ? [...inventory.supplements, ...inventory.apparel, ...inventory.gear]
        : inventory[activeCategory.toLowerCase()];

    if (searchQuery.trim() !== "") {
      items = items.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return items;
  }, [inventory, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#030303] text-white px-6 md:px-10 pt-28 pb-24">
      <h1 className="text-5xl font-black mb-8">MUSCLE HUB STORE</h1>

      {/* FILTER BAR */}
      <div className="flex items-center gap-4 mb-10">
        {["All", "Supplements", "Apparel", "Gear"].map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-bold uppercase transition ${
              activeCategory === cat ? "bg-white text-black" : "text-gray-400 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}

        <div className="relative ml-auto w-72">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#0b0b0b] border border-white/15 text-sm"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* PRODUCTS */}
      {allItems.length === 0 ? (
        <p className="text-center text-gray-400 mt-24">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5 gap-6">
          {allItems.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Store;
