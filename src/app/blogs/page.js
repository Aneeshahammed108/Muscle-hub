import React from 'react';
import Navbar from '../../Pages/Landing/Navbar'; // Import Navbar so it shows on this page too
import LandingPage from '@/Pages/Landing/LandingPage';

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <LandingPage />
    </main>
  );
}