
import React from 'react';
import { Check } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    'STAR Certified Smog Station',
    'Pass or Don\'t Pay Guarantee',
    'State-of-the-Art Emissions Analyzers',
    'Same Day Testing Available',
    'Free Re-Test After Repairs',
    'All Makes & Models Welcome'
  ];

  return (
    <section id="why-us" className="py-24 bg-[#0a0a0a] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Content */}
          <div className="w-full lg:w-1/2">
            <div className="flex items-center space-x-3 mb-4">
              <span className="h-px w-8 bg-[#e63946]"></span>
              <span className="text-[#e63946] text-sm font-bold uppercase tracking-widest">Why ViejoSmog</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-oswald font-bold uppercase leading-tight mb-8">
              THE HIGHEST STANDARD <br /> IN <span className="text-[#e63946]">EMISSIONS TESTING</span>
            </h2>
            
            <p className="text-gray-400 mb-10 text-lg leading-relaxed">
              We understand that emissions compliance isn't just a legal requirement—it's about protecting the environment and keeping your vehicle at peak performance. Our certified specialists use the latest diagnostic equipment to ensure accurate, reliable results.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-3 group">
                  <div className="w-6 h-6 rounded-full bg-[#1a1a1a] flex items-center justify-center group-hover:bg-[#e63946] transition-colors duration-300">
                    <Check className="w-3.5 h-3.5 text-[#e63946] group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-gray-300 font-semibold">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 flex items-center space-x-8">
              <div className="flex flex-col">
                <span className="text-3xl font-oswald font-bold text-white">98%</span>
                <span className="text-xs text-white/40 uppercase tracking-widest">First-Pass Rate</span>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-oswald font-bold text-white">100%</span>
                <span className="text-xs text-white/40 uppercase tracking-widest">Satisfaction Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative z-10 p-4 border border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1517524206127-48bbd362f39e?q=80&w=1200" 
                alt="Expert Mechanic" 
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-8 -left-8 bg-[#e63946] p-8 hidden md:block">
                <p className="text-white font-oswald text-4xl font-bold italic tracking-tighter">STAR CERTIFIED</p>
              </div>
            </div>
            
            {/* Background Accents */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#e63946]/5 blur-3xl rounded-full -z-0"></div>
            <div className="absolute -top-10 -right-10 w-40 h-40 border-t-2 border-r-2 border-[#e63946]/30 -z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
