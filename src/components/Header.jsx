import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from '../assets/logo.avif';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 w-full bg-white shadow-sm z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-4 py-4">

        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="NayePankh Foundation Logo"
            className="h-10 md:h-12 w-auto object-contain"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/150x50/0A1172/FFFFFF?text=NayePankh+Logo";
            }}
          />

          <span className="text-lg md:text-xl font-bold text-brand-primary hidden sm:block">
            NayePankh Foundation
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#home" className="relative text-brand-secondary hover:text-brand-primary font-medium transition-colors pb-1 after:content-[''] after:absolute after:left-1/4 after:bottom-0 after:h-[2px] after:w-1/2 after:bg-current after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-center">Home</a>
          <a href="#about" className="relative text-brand-secondary hover:text-brand-primary font-medium transition-colors pb-1 after:content-[''] after:absolute after:left-1/4 after:bottom-0 after:h-[2px] after:w-1/2 after:bg-current after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-center">About</a>
          <a href="#gallery" className="relative text-brand-secondary hover:text-brand-primary font-medium transition-colors pb-1 after:content-[''] after:absolute after:left-1/4 after:bottom-0 after:h-[2px] after:w-1/2 after:bg-current after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-center">Gallery</a>
          <a href="#volunteer" className="relative text-brand-secondary hover:text-brand-primary font-medium transition-colors pb-1 after:content-[''] after:absolute after:left-1/4 after:bottom-0 after:h-[2px] after:w-1/2 after:bg-current after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-center">Volunteer</a>
        </nav>

        {/* CTA Button and Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button className="bg-brand-primary text-white px-5 py-2 md:px-6 md:py-2 rounded-md font-semibold hover:bg-brand-primary/90 transition-colors shadow-sm text-sm md:text-base">
            Donate
          </button>
          <button
            className="md:hidden relative w-7 h-7 text-brand-secondary hover:text-brand-primary focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu
              size={28}
              className={`absolute inset-0 transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`}
            />
            <X
              size={28}
              className={`absolute inset-0 transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`}
            />
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden absolute w-full bg-white shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-64 opacity-100 border-t border-gray-100' : 'max-h-0 opacity-0 border-transparent'}`}
      >
        <div className="pb-4 px-4 flex flex-col gap-4 pt-4">
          <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-brand-secondary hover:text-brand-primary font-medium transition-colors border-b border-gray-50 pb-2">Home</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-brand-secondary hover:text-brand-primary font-medium transition-colors border-b border-gray-50 pb-2">About</a>
          <a href="#gallery" onClick={() => setIsMenuOpen(false)} className="text-brand-secondary hover:text-brand-primary font-medium transition-colors border-b border-gray-50 pb-2">Gallery</a>
          <a href="#volunteer" onClick={() => setIsMenuOpen(false)} className="text-brand-secondary hover:text-brand-primary font-medium transition-colors border-b border-gray-50 pb-2">Volunteer</a>
        </div>
      </div>
    </header>
  );
};

export default Header;