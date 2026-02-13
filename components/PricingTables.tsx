
import React from 'react';
import { Check } from 'lucide-react';

export const PricingTables: React.FC = () => {
  const plans = [
    {
      name: 'Standard Smog',
      price: '49',
      features: ['Emissions Test', 'Visual Inspection', 'OBD-II Scan', 'Certificate Filing'],
      isHighlighted: false
    },
    {
      name: 'Smog + Pre-Check',
      price: '89',
      features: ['Full Pre-Inspection', 'Emissions Test', 'Diagnostic Report', 'Free Re-Test', 'Priority Scheduling'],
      isHighlighted: true
    },
    {
      name: 'Complete Care',
      price: '199',
      features: ['Pre-Check + Smog Test', 'Minor Emissions Repair', 'O2 Sensor Check', 'Catalytic Converter Eval', 'Extended Warranty'],
      isHighlighted: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-oswald font-bold uppercase mb-4 tracking-wider">Smog Service Packages</h2>
          <div className="w-20 h-1 bg-[#e63946] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              className={`p-10 flex flex-col transition-all duration-500 transform hover:-translate-y-2 ${
                plan.isHighlighted 
                  ? 'bg-[#e63946] scale-105 shadow-2xl z-10 text-white' 
                  : 'bg-[#1a1a1a] border border-white/5 text-white'
              }`}
            >
              <h3 className={`text-xl font-oswald font-bold uppercase mb-6 ${plan.isHighlighted ? 'text-white' : 'text-[#e63946]'}`}>
                {plan.name}
              </h3>
              
              <div className="flex items-baseline mb-8">
                <span className="text-2xl font-bold">$</span>
                <span className="text-6xl font-oswald font-bold mx-1">{plan.price}</span>
                <span className="text-sm font-semibold opacity-70">/ visit</span>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center space-x-3 text-sm font-medium">
                    <Check className={`w-4 h-4 ${plan.isHighlighted ? 'text-white' : 'text-[#e63946]'}`} />
                    <span className={plan.isHighlighted ? 'text-white/90' : 'text-gray-400'}>{f}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 font-bold uppercase tracking-widest transition-colors ${
                plan.isHighlighted 
                  ? 'bg-black text-white hover:bg-white/20' 
                  : 'bg-white/10 text-white hover:bg-[#e63946]'
              }`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
