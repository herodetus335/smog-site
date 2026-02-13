
import React from 'react';
import { ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with cinematic overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=2000" 
          alt="Luxury car mechanic" 
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/30"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <div className="flex items-center space-x-4 mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            <div className="w-12 h-1 bg-[#e63946]"></div>
            <span className="text-[#e63946] font-bold tracking-[0.3em] uppercase text-sm">Certified Smog & Emissions Experts</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-oswald font-bold leading-none mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            SMOG CHECK & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e63946] to-[#b91c1c]">EMISSIONS SERVICES</span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-10 max-w-xl leading-relaxed opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
            California's premier STAR-certified smog station. Fast, accurate emissions testing and expert repairs to keep your vehicle compliant and running clean.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
            <button className="bg-[#e63946] text-white px-10 py-5 rounded-sm font-bold uppercase tracking-widest flex items-center justify-center group hover:bg-[#b91c1c] transition-all duration-300">
              Book Smog Check
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border border-white/20 text-white px-10 py-5 rounded-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
              Check If You'll Pass
            </button>
          </div>
        </div>
      </div>

      {/* Bottom decorative bar */}
      <div className="absolute bottom-10 left-0 w-full px-6 flex justify-between items-end">
        <div className="hidden lg:flex flex-col space-y-6">
          <div className="flex flex-col">
            <span className="text-white/40 text-xs font-bold uppercase tracking-[0.2em] mb-1">Location</span>
            <span className="text-sm font-semibold">123 Racing Way, Motor City</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white/40 text-xs font-bold uppercase tracking-[0.2em] mb-1">Operating Hours</span>
            <span className="text-sm font-semibold">Mon - Sat: 8AM - 6PM</span>
          </div>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="w-px h-20 bg-gradient-to-t from-[#e63946] to-transparent mb-4"></div>
          <span className="text-xs text-white/40 uppercase tracking-[0.5em] rotate-180 [writing-mode:vertical-lr]">Scroll</span>
        </div>
      </div>

      <style>{`
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-slow-zoom { animation: slow-zoom 20s infinite alternate linear; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
      `}</style>
    </section>
  );
};
