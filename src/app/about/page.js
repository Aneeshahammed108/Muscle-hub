import React from 'react';
import Navbar from '../../Pages/Landing/Navbar'; // Import Navbar so it shows on this page too
import About from '../../Pages/About/About';     // Import your About component

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <About />
    </main>
  );
}