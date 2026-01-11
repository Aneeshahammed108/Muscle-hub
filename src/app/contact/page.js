import React from 'react';
import Navbar from '../../Pages/Landing/Navbar';
import Contact from '../../Pages/Contact/Contact'; 
import Footer from '../../Pages/Landing/Footer';

export default function ContactPage() {
  return (
    <main className="bg-[#030303] min-h-screen">
      <Navbar />
      <Contact />
      <Footer />
    </main>
  );
}