"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link'; // Import Link

const Navbar = () => {
  // State to track if the user has scrolled
  const [isScrolled, setIsScrolled] = useState(false);

  // Effect to listen for scroll events
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Clean up event listener on component unmount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-16 transition-all duration-300 ease-in-out
        ${isScrolled
          ? 'bg-[#080c14]/90 backdrop-blur-md shadow-lg py-4' // Styles when scrolled
          : 'bg-transparent py-6' // Styles when at the top
        }
      `}
    >
      {/* Logo Section - Click to go Home */}
      <Link href="/">
        <div className="flex flex-col leading-none cursor-pointer">
          <span className="text-2xl font-bold italic text-blue-600 tracking-tighter">UFC</span>
          <span className="text-sm font-semibold tracking-widest text-white">GYM</span>
        </div>
      </Link>

      {/* Navigation Links */}
      <ul className="hidden md:flex items-center space-x-8 text-xs font-bold tracking-wider text-gray-300 uppercase">
        <li className="hover:text-white cursor-pointer transition">
          <Link href="/store" className="hover:text-white cursor-pointer transition">
            Store
          </Link>
        </li>
        <li className="hover:text-white cursor-pointer transition">
          <Link href="/blogs" className="hover:text-white cursor-pointer transition">
            Blogs
          </Link>
          </li>

        {/* About Us Link */}
        <li>
          <Link href="/about" className="hover:text-white cursor-pointer transition">
            About Us
          </Link>
        </li>

        {/* Contact Us Link - UPDATED */}
        <li>
          <Link href="/contact" className="hover:text-white cursor-pointer transition">
            Contact Us
          </Link>
        </li>
      </ul>

      {/* Action Icons */}
      <div className="flex items-center space-x-6 text-white">
        <button className="hover:text-blue-500 transition transform hover:scale-110">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </button>
        <button className="hover:text-blue-500 transition transform hover:scale-110">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;