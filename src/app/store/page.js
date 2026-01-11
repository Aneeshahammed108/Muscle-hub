import React from 'react';
import Navbar from '../../Pages/Landing/Navbar';
import Store from '../../Pages/Store/Store';
import Footer from '../../Pages/Landing/Footer';

export default function StorePage() {
  return (
    <main className="bg-[#030303] min-h-screen">
      <Navbar />
      <Store />
      <Footer />
    </main>
  );
}