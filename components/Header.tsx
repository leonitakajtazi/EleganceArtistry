
import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-sm shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className={`font-serif text-2xl font-bold transition-colors ${isScrolled ? 'text-stone-800' : 'text-white md:text-stone-800'}`}>
          Elegance Artistry
        </a>
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="text-stone-600 hover:text-amber-600 transition-colors duration-300">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="bg-stone-800 text-white px-6 py-2 rounded-full hover:bg-amber-600 transition-all duration-300 transform hover:scale-105">
            Book Now
          </a>
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className={`z-50 relative transition-colors ${isScrolled ? 'text-stone-800' : 'text-white'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-0 left-0 w-full bg-white transition-transform duration-300 ease-in-out ${isOpen ? 'transform translate-y-0' : 'transform -translate-y-full'}`}>
          <div className="flex flex-col items-center justify-center h-screen space-y-8">
              {NAV_LINKS.map((link) => (
                  <a key={link.label} href={link.href} onClick={() => setIsOpen(false)} className="text-stone-800 text-2xl hover:text-amber-600 transition-colors duration-300">
                      {link.label}
                  </a>
              ))}
              <a href="#contact" onClick={() => setIsOpen(false)} className="bg-stone-800 text-white px-8 py-3 rounded-full text-lg hover:bg-amber-600 transition-all duration-300 transform hover:scale-105">
                Book Now
              </a>
          </div>
      </div>
    </header>
  );
};

export default Header;
