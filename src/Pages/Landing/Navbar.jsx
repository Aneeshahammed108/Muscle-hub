"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation Items Array for cleaner code
  const navLinks = [
    { name: 'Store', path: '/store' },
    { name: 'Blogs', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <>
      <nav 
        className={`
          fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out border-b
          ${isScrolled 
            ? 'bg-[#030303]/80 backdrop-blur-xl border-white/10 py-4 shadow-2xl' 
            : 'bg-transparent border-transparent py-6'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex items-center justify-between">
          
          {/* === Logo === */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="text-3xl font-black italic text-blue-600 tracking-tighter group-hover:text-blue-500 transition-colors">UFC</span>
            <span className="text-[10px] font-bold tracking-[0.3em] text-white group-hover:text-gray-300 transition-colors">GYM</span>
          </Link>

          {/* === Desktop Navigation === */}
          <ul className="hidden md:flex items-center space-x-10">
            {navLinks.map((link, index) => (
              <li key={index} className="relative group">
                <Link 
                  href={link.path} 
                  className="text-xs font-bold tracking-[0.15em] text-gray-300 uppercase hover:text-white transition-colors py-2 block"
                >
                  {link.name}
                </Link>
                {/* Animated Underline */}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>

          {/* === Action Icons === */}
          <div className="flex items-center space-x-6 text-white">
            
            {/* Search Icon */}
            <button className="hidden md:block hover:text-blue-500 transition-transform hover:scale-110">
              <Search size={20} />
            </button>

            {/* Cart Icon with Badge */}
            <Link href="/store" className="relative hover:text-blue-500 transition-transform hover:scale-110">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-blue-600 text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full text-white border border-[#030303]">
                2
              </span>
            </Link>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white hover:text-blue-500 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* === Mobile Menu Overlay === */}
      <div 
        className={`
          fixed inset-0 z-40 bg-[#030303] flex flex-col items-center justify-center space-y-8 transition-transform duration-300 ease-in-out md:hidden
          ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {navLinks.map((link, index) => (
          <Link 
            key={index}
            href={link.path}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-black text-white uppercase tracking-widest hover:text-blue-500 transition-colors"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </>
  );
};

export default Navbar;