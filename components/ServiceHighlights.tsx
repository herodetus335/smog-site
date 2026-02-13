
import React from 'react';
import { Gauge, Wrench, ShieldCheck, FileCheck } from 'lucide-react';

export const ServiceHighlights: React.FC = () => {
  const highlights = [
    {
      title: 'Smog Check',
      description: 'Fast, certified smog testing for all vehicle makes and models. In and out in 30 minutes or less.',
      icon: Gauge,
    },
    {
      title: 'Emissions Repair',
      description: 'Expert diagnostics and repair for failed smog tests. We fix the issue and retest at no extra charge.',
      icon: Wrench,
    },
    {
      title: 'STAR Certified Testing',
      description: 'Licensed STAR station for gross polluters and directed vehicles. State-required testing done right.',
      icon: FileCheck,
    },
  ];

  return (
    <section id="services" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, idx) => (
            <div 
              key={idx}
              className="group relative p-10 bg-[#1a1a1a] border border-white/5 hover:border-[#e63946]/50 transition-all duration-500 overflow-hidden"
            >
              {/* Hover background effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#e63946]/5 rounded-bl-full translate-x-full -translate-y-full group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700"></div>
              
              <div className="mb-8">
                <item.icon className="w-12 h-12 text-[#e63946] group-hover:scale-110 transition-transform duration-500" strokeWidth={1.5} />
              </div>
              
              <h3 className="text-2xl font-oswald uppercase font-bold mb-4 tracking-wide group-hover:text-[#e63946] transition-colors">
                {item.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed mb-6">
                {item.description}
              </p>
              
              <a href="#" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-white/60 hover:text-white transition-colors">
                Learn More <div className="ml-2 w-4 h-px bg-white/20 group-hover:w-8 group-hover:bg-[#e63946] transition-all"></div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
