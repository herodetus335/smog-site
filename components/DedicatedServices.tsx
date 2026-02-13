
import React from 'react';
import { Gauge, Zap, Wrench, ShieldCheck } from 'lucide-react';

export const DedicatedServices: React.FC = () => {
  const services = [
    {
      title: 'Standard Smog Check',
      desc: 'Quick and accurate emissions testing for registration renewal and compliance verification.',
      img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=300&h=300&fit=crop',
      icon: Gauge
    },
    {
      title: 'STAR Certification Test',
      desc: 'Authorized STAR station for directed vehicles, gross polluters, and change-of-ownership inspections.',
      img: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=300&h=300&fit=crop',
      icon: ShieldCheck
    },
    {
      title: 'Emissions Repair',
      desc: 'Expert diagnosis and repair of catalytic converters, O2 sensors, EGR valves, and check engine lights.',
      img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=300&h=300&fit=crop',
      icon: Wrench
    },
    {
      title: 'Diesel Emissions Testing',
      desc: 'Specialized opacity testing for diesel vehicles with comprehensive exhaust system inspection.',
      img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=300&h=300&fit=crop',
      icon: Zap
    }
  ];

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-oswald font-bold uppercase mb-4 tracking-wider">Certified Emissions Expertise</h2>
          <div className="w-20 h-1 bg-[#e63946] mx-auto"></div>
        </div>

        <div className="space-y-6 max-w-5xl mx-auto">
          {services.map((s, idx) => (
            <div key={idx} className="group bg-[#111111] p-6 flex flex-col md:flex-row items-center gap-8 border border-white/5 hover:border-[#e63946]/30 transition-all duration-300">
              <div className="w-32 h-32 overflow-hidden flex-shrink-0 border border-white/10">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              
              <div className="flex-grow text-center md:text-left">
                <h3 className="text-2xl font-oswald font-bold uppercase mb-2 group-hover:text-[#e63946] transition-colors">{s.title}</h3>
                <p className="text-gray-400">{s.desc}</p>
              </div>

              <div className="flex-shrink-0">
                <button className="p-4 rounded-full border border-white/10 group-hover:bg-[#e63946] group-hover:border-[#e63946] transition-all duration-300">
                  <s.icon className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
