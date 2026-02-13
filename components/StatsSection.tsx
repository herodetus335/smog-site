
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Star } from 'lucide-react';

/* ── Animated counter hook ── */
function useCountUp(end: number, duration: number, start: boolean): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime: number | null = null;
    let rafId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * end));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [end, duration, start]);

  return value;
}

/* ── Stat Card ── */
interface StatCardProps {
  value: number;
  suffix: string;
  label: string;
  animate: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ value, suffix, label, animate }) => {
  const count = useCountUp(value, 2000, animate);

  return (
    <div className={`stat-card p-8 border border-white/5 bg-[#111111] cursor-default ${animate ? 'animate' : ''}`}>
      <h4 className="stat-number text-6xl font-oswald font-bold text-[#e63946] mb-2">
        {animate ? count : 0}{suffix}
      </h4>
      <p className="text-sm font-bold uppercase tracking-widest text-white/40">
        {label}
      </p>
    </div>
  );
};

/* ── Stats Section ── */
export const StatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const handleIntersection = useCallback((entries: IntersectionObserverEntry[]) => {
    const [entry] = entries;
    if (entry.isIntersecting) {
      setIsVisible(true);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.2,
    });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [handleIntersection]);

  const stats = [
    { value: 12, suffix: '+', label: 'Years Certified' },
    { value: 15, suffix: 'k+', label: 'Smog Tests Done' },
    { value: 98, suffix: '%', label: 'First-Pass Rate' },
    { value: 250, suffix: '+', label: '5-Star Reviews' },
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-8">
            {stats.map((stat) => (
              <StatCard
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                animate={isVisible}
              />
            ))}
          </div>

          {/* Testimonial Card */}
          <div className={`testimonial-card relative ${isVisible ? 'animate' : ''}`}>
            <div className="testimonial-inner bg-[#1a1a1a] p-12 border border-white/5 relative z-10">
              <div className="flex space-x-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="star-icon w-5 h-5 fill-[#e63946] text-[#e63946]" />
                ))}
              </div>
              <p className="text-2xl font-light italic leading-relaxed text-gray-200 mb-8">
                "The only place I trust for emissions compliance. The level of professionalism and technical knowledge at ViejoSmog is unmatched. They don't just test cars; they ensure they run clean."
              </p>
              <div className="flex items-center space-x-4">
                <img
                  src="https://picsum.photos/id/64/100/100"
                  alt="Customer"
                  className="customer-avatar w-14 h-14 rounded-full grayscale border border-[#e63946]/30"
                />
                <div>
                  <h5 className="font-bold text-white uppercase tracking-widest">Robert Chen</h5>
                  <p className="text-xs text-[#e63946] font-bold uppercase tracking-widest">Fleet Manager</p>
                </div>
              </div>
            </div>
            {/* Decoration */}
            <div className="testimonial-decoration absolute top-10 right-10 w-full h-full border border-[#e63946]/20 -z-0 translate-x-4 translate-y-4"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
