
import React, { useState } from 'react';
import { Menu, X, Phone, CloudOff } from 'lucide-react';

interface HeaderProps {
  scrolled: boolean;
}

export const Header: React.FC<HeaderProps> = ({ scrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#why-us' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'News', href: '#blog' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md py-4 shadow-2xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-[#e63946] flex items-center justify-center rounded-sm transform group-hover:rotate-12 transition-transform">
            <CloudOff className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-oswald tracking-tighter uppercase font-bold">
            Viejo<span className="text-[#e63946]">Smog</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-widest hover:text-[#e63946] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:+1234567890" 
            className="flex items-center space-x-2 bg-white/10 hover:bg-[#e63946] px-5 py-2.5 rounded-full transition-all duration-300"
          >
            <Phone className="w-4 h-4" />
            <span className="text-sm font-bold">+1 (555) 012-3456</span>
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-[#0a0a0a] z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
        {navLinks.map((link) => (
          <a 
            key={link.name}
            href={link.href}
            onClick={() => setIsMenuOpen(false)}
            className="text-3xl font-oswald uppercase tracking-widest hover:text-[#e63946]"
          >
            {link.name}
          </a>
        ))}
        <button className="bg-[#e63946] text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest">
          Book Smog Check
        </button>
      </div>
    </header>
  );
};
