
import React, { useState, useEffect } from 'react';
import { BUSINESS_INFO } from '../constants';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Success Stories', id: 'success' },
    { name: 'Buy', id: 'buy' },
    { name: 'Sell', id: 'sell' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div 
          onClick={() => onNavigate('home')} 
          className="cursor-pointer group"
        >
          <span className={`text-2xl font-serif font-bold tracking-tight transition-colors ${
            isScrolled ? 'text-slate-900' : 'text-white'
          }`}>
            KEYES <span className="font-light italic text-amber-600">Real Estate</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-amber-600 ${
                isScrolled ? 'text-slate-700' : 'text-white'
              } ${currentPage === link.id ? 'text-amber-600' : ''}`}
            >
              {link.name.toUpperCase()}
            </button>
          ))}
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className={`px-6 py-2 border rounded-full text-sm font-semibold transition-all ${
              isScrolled 
                ? 'border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white' 
                : 'border-white text-white hover:bg-white hover:text-slate-900'
            }`}
          >
            CALL US
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${isScrolled ? 'bg-slate-900' : 'bg-white'}`}></div>
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${isScrolled ? 'bg-slate-900' : 'bg-white'}`}></div>
          <div className={`w-6 h-0.5 transition-all ${isScrolled ? 'bg-slate-900' : 'bg-white'}`}></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 right-0 border-t py-6 px-6 space-y-4 shadow-xl">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onNavigate(link.id);
                setIsMenuOpen(false);
              }}
              className="block w-full text-left text-slate-800 text-lg font-medium border-b border-slate-100 pb-2"
            >
              {link.name}
            </button>
          ))}
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="block w-full text-center bg-slate-900 text-white py-3 rounded-lg font-semibold"
          >
            Call {BUSINESS_INFO.phone}
          </a>
        </div>
      )}
    </nav>
  );
};
