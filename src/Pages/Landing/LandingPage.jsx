import React from "react";

import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import ProgramsSection from "./ProgramsSection";
import PopularExercises from "./PopularExercises";
import ServicesSection from "./ServicesSection";
import SuccessStories from "./SuccessStories";
import PromotionalBanner from "./PromotionalBanner";
import SubscribeSection from "./SubscribeSection";
import Footer from "./Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#080c14] text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ProgramsSection />
      <PopularExercises />
      <ServicesSection />
      <SuccessStories />
      <PromotionalBanner />
      <SubscribeSection />
      <Footer />
    </div>
  );
}

