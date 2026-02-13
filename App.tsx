
import React, { useState, useEffect } from 'react';
import { 
  Wrench, 
  Gauge, 
  ShieldCheck, 
  ChevronRight, 
  Menu, 
  X, 
  Phone, 
  MapPin, 
  Instagram, 
  Facebook, 
  Twitter,
  Settings,
  Zap,
  Check,
  Star,
  MessageSquare
} from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServiceHighlights } from './components/ServiceHighlights';
import { WhyChooseUs } from './components/WhyChooseUs';
import { DedicatedServices } from './components/DedicatedServices';
import { VisualBreak } from './components/VisualBreak';
import { StatsSection } from './components/StatsSection';
import { PricingTables } from './components/PricingTables';
import { BlogSection } from './components/BlogSection';
import { Footer } from './components/Footer';
import { SmogCalculator } from './components/SmogCalculator';

// const AIAdvisor = lazy(() => import('./components/AIAdvisor'));

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#e63946] selection:text-white">
      <Header scrolled={scrolled} />
      
      <main>
        <Hero />
        <ServiceHighlights />
        <WhyChooseUs />
        <DedicatedServices />
        <VisualBreak />
        {/* AIAdvisor temporarily disabled to isolate error
        <Suspense fallback={<div className="py-24 text-center text-gray-400">Loading AI Advisor…</div>}>
          <AIAdvisor />
        </Suspense> */}
        <StatsSection />
        <SmogCalculator />
        <PricingTables />
        <BlogSection />
      </main>

      <Footer />
      
      {/* Floating CTA Mobile Only */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <button className="bg-[#e63946] text-white p-4 rounded-full shadow-2xl hover:bg-[#b91c1c] transition-all duration-300">
          <Phone className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default App;
