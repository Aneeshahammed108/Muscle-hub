"use client";
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const SuccessStories = () => {
  // 10 Review Cards Data
  const reviews = [
    {
      id: 1,
      name: "Lulu T.",
      role: "Member since 2018",
      title: "Excellent Training Given By Gymx",
      quote: "I trained with Janis for 8 years, rehabbing my severely broken ankle. A few years later, I had an ankle replacement and once again, rehabbed at Janis' Gym. I am the Power Plate queen now!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop&q=80"
    },
    {
      id: 2,
      name: "Mark R.",
      role: "Pro Athlete",
      title: "Best Equipment in Town",
      quote: "The variety of machines here is unmatched. Whether you are into powerlifting or cardio, they have everything. The atmosphere pushes you to do your best every single day.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80"
    },
    {
      id: 3,
      name: "Sarah J.",
      role: "Yoga Instructor",
      title: "Amazing Community",
      quote: "It's not just a gym, it's a family. The group classes are high energy and the coaches actually care about your form and progress. Highly recommended!",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80"
    },
    {
      id: 4,
      name: "David K.",
      role: "Bodybuilder",
      title: "Serious Gains",
      quote: "If you want results, this is the place. No nonsense, just hard work and great support. The personal trainers are knowledgeable and pushed me past my limits.",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&auto=format&fit=crop&q=80"
    },
    {
      id: 5,
      name: "Emily W.",
      role: "Marathon Runner",
      title: "Perfect for Cardio",
      quote: "The treadmill section is huge, and the air conditioning is perfect. I can train for my marathons year-round without worrying about the weather. Love it!",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80"
    },
    {
      id: 6,
      name: "James L.",
      role: "Crossfit Enthusiast",
      title: "Intense Workouts",
      quote: "The functional training area is top-notch. Ropes, sleds, tires—they have it all. It's the best place to test your endurance and strength.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80"
    },
    {
      id: 7,
      name: "Jessica M.",
      role: "New Mom",
      title: "Post-Partum Recovery",
      quote: "The coaches helped me get my strength back safely after pregnancy. They customized a plan that worked for my schedule and my body. I feel stronger than ever.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80"
    },
    {
      id: 8,
      name: "Robert P.",
      role: "Senior Member",
      title: "Age is Just a Number",
      quote: "I was intimidated at first, but the staff made me feel welcome. The low-impact machines are great for my joints, and I've never felt healthier at 65.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80"
    },
    {
      id: 9,
      name: "Ashley T.",
      role: "Student",
      title: "Student Friendly",
      quote: "Great student discounts and flexible hours. I can come in late at night after studying and get a quick lift in. The 24/7 access is a lifesaver.",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80"
    },
    {
      id: 10,
      name: "Michael B.",
      role: "Entrepreneur",
      title: "Stress Relief",
      quote: "Running my own business is stressful. This gym is my sanctuary. 45 minutes here clears my head completely. Best investment I've made for my mental health.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
      setIsAnimating(false);
    }, 300); // Wait for exit animation
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
      setIsAnimating(false);
    }, 300);
  };

  return (
    <section className="relative w-full py-24 px-6 md:px-16 overflow-hidden min-h-[700px] flex flex-col items-center justify-center bg-[#080c14]">
      
      {/* Background with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920" 
          alt="Gym Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-[#080c14]/90 to-transparent"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
        
        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-blue-500 mb-20 text-center tracking-tight">
          Success Stories
        </h2>

        {/* Card Container */}
        <div className="relative w-full max-w-3xl">
          
          {/* Navigation Buttons (Desktop: Sides) */}
          <button 
            onClick={handlePrev}
            className="absolute left-[-60px] top-1/2 transform -translate-y-1/2 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-gray-800/50 hover:bg-blue-600 text-white transition-all duration-300 backdrop-blur-sm z-20 group"
          >
            <ChevronLeft size={28} className="group-hover:scale-110 transition-transform" />
          </button>

          <button 
            onClick={handleNext}
            className="absolute right-[-60px] top-1/2 transform -translate-y-1/2 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-gray-800/50 hover:bg-blue-600 text-white transition-all duration-300 backdrop-blur-sm z-20 group"
          >
            <ChevronRight size={28} className="group-hover:scale-110 transition-transform" />
          </button>

          {/* The Review Card */}
          <div 
            className={`
              relative bg-[#1a202c]/60 backdrop-blur-xl border border-white/10 p-8 md:p-14 rounded-2xl shadow-2xl 
              flex flex-col items-center text-center transition-all duration-300 ease-in-out
              ${isAnimating ? 'opacity-0 scale-95 translate-y-4' : 'opacity-100 scale-100 translate-y-0'}
            `}
          >
            {/* Decorative Quote Icon */}
            <Quote className="absolute top-8 left-8 text-blue-500/20 w-16 h-16 transform rotate-180" />

            {/* Avatar Image (Floating) */}
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
              <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-br from-blue-500 to-purple-600 shadow-xl">
                <img 
                  src={reviews[currentIndex].avatar} 
                  alt={reviews[currentIndex].name} 
                  className="w-full h-full object-cover rounded-full border-4 border-[#080c14]"
                />
              </div>
            </div>

            {/* Content */}
            <div className="mt-10 space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-wide">
                {reviews[currentIndex].title}
              </h3>
              
              <p className="text-gray-300 text-base md:text-lg leading-relaxed italic font-light relative z-10">
                {reviews[currentIndex].quote}
              </p>

              {/* Author Info */}
              <div className="pt-4 border-t border-gray-700/50 w-full max-w-xs mx-auto">
                <h4 className="text-blue-400 font-bold text-lg uppercase tracking-wider">
                  {reviews[currentIndex].name}
                </h4>
                <span className="text-gray-500 text-xs font-semibold">
                  {reviews[currentIndex].role}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation & Dots */}
        <div className="flex items-center gap-6 mt-10">
          {/* Mobile Left Button */}
          <button 
            onClick={handlePrev}
            className="md:hidden p-2 rounded-full bg-gray-800 text-white hover:bg-blue-600 transition"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex space-x-2">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAnimating(true);
                  setTimeout(() => {
                    setCurrentIndex(index);
                    setIsAnimating(false);
                  }, 300);
                }}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex 
                    ? 'w-8 h-2 bg-blue-500' 
                    : 'w-2 h-2 bg-gray-600 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Mobile Right Button */}
          <button 
            onClick={handleNext}
            className="md:hidden p-2 rounded-full bg-gray-800 text-white hover:bg-blue-600 transition"
          >
            <ChevronRight size={24} />
          </button>
        </div>

      </div>

    </section>
  );
};

export default SuccessStories;