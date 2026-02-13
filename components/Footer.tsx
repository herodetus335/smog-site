
import React from 'react';
// Consolidated ChevronRight with other lucide-react imports at the top
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin, ChevronRight, CloudOff } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0a0a] pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Logo & About */}
          <div className="col-span-1 lg:col-span-1">
            <a href="#" className="flex items-center space-x-2 mb-8">
              <div className="w-8 h-8 bg-[#e63946] flex items-center justify-center rounded-sm">
                <CloudOff className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-oswald tracking-tighter uppercase font-bold">
                Viejo<span className="text-[#e63946]">Smog</span>
              </span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Premium smog and emissions services for the modern driver. We specialize in certified smog testing, emissions repair, and environmental compliance.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#e63946] hover:border-[#e63946] transition-all">
                  <Icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-oswald uppercase font-bold mb-8 tracking-widest text-white">Quick Links</h4>
            <ul className="space-y-4">
              {['Smog Check', 'Emissions Repair', 'STAR Testing', 'Diesel Testing', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-[#e63946] transition-colors text-sm uppercase font-bold tracking-widest flex items-center group">
                    <span className="w-0 group-hover:w-4 h-px bg-[#e63946] transition-all mr-0 group-hover:mr-2"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-oswald uppercase font-bold mb-8 tracking-widest text-white">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4">
                <MapPin className="w-5 h-5 text-[#e63946] mt-1" />
                <span className="text-gray-500 text-sm">123 Racing Way, Suite 100<br />Motor City, CA 90210</span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone className="w-5 h-5 text-[#e63946]" />
                <span className="text-gray-500 text-sm">+1 (555) 012-3456</span>
              </li>
              <li className="flex items-center space-x-4">
                <Mail className="w-5 h-5 text-[#e63946]" />
                <span className="text-gray-500 text-sm">service@viejosmog.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-oswald uppercase font-bold mb-8 tracking-widest text-white">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-6">Stay updated with the latest smog tips and emissions news.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full bg-[#1a1a1a] border border-white/5 py-4 px-6 text-sm text-white focus:outline-none focus:border-[#e63946] transition-colors"
              />
              <button className="absolute right-2 top-2 bg-[#e63946] text-white p-2 hover:bg-[#b91c1c] transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-white/30 font-bold uppercase tracking-[0.2em]">
          <p>© 2024 ViejoSmog. All Rights Reserved.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
