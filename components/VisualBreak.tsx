
import React from 'react';

export const VisualBreak: React.FC = () => {
  return (
    <section className="relative h-[60vh] w-full overflow-hidden">
      {/* Background image - car on road */}
      <img
        src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2500"
        alt="Car on road"
        className="w-full h-full object-cover grayscale brightness-40 contrast-125 scale-105 vb-zoom"
      />

      {/* Dark overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]/80"></div>
      <div className="absolute inset-0 bg-[#e63946]/5 mix-blend-overlay"></div>

      {/* Animated scan line */}
      <div className="vb-scanline absolute left-0 w-full h-px bg-gradient-to-r from-transparent via-[#e63946]/60 to-transparent"></div>

      {/* Floating emission particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="vb-particle vb-particle-1"></div>
        <div className="vb-particle vb-particle-2"></div>
        <div className="vb-particle vb-particle-3"></div>
        <div className="vb-particle vb-particle-4"></div>
        <div className="vb-particle vb-particle-5"></div>
        <div className="vb-particle vb-particle-6"></div>
        <div className="vb-particle vb-particle-7"></div>
        <div className="vb-particle vb-particle-8"></div>
      </div>

      {/* Horizontal glow lines */}
      <div className="absolute top-0 left-0 w-full h-px vb-glow-line"></div>
      <div className="absolute bottom-0 left-0 w-full h-px vb-glow-line" style={{ animationDelay: '2s' }}></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <div className="mb-8 relative">
          <span className="text-white/40 font-bold uppercase tracking-[1em] block mb-4 text-xs vb-subtitle">
            Clean Air Commitment
          </span>
          <h2 className="text-4xl md:text-7xl font-oswald font-bold text-white uppercase tracking-tighter vb-title">
            DRIVEN BY <span className="italic text-[#e63946] vb-highlight">CLEAN AIR</span>
          </h2>
        </div>

        {/* Animated vertical line with pulse dot */}
        <div className="relative">
          <div className="w-px h-24 bg-gradient-to-b from-[#e63946] to-transparent"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#e63946] vb-pulse-dot"></div>
        </div>
      </div>

      <style>{`
        @keyframes vb-slow-zoom {
          0% { transform: scale(1.05); }
          100% { transform: scale(1.15); }
        }
        .vb-zoom {
          animation: vb-slow-zoom 25s infinite alternate ease-in-out;
        }

        @keyframes vb-scan {
          0% { top: -2px; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .vb-scanline {
          animation: vb-scan 6s ease-in-out infinite;
        }

        @keyframes vb-float-up {
          0% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0;
          }
          10% { opacity: 0.6; }
          90% { opacity: 0.1; }
          100% {
            transform: translateY(-300px) translateX(30px) scale(0.3);
            opacity: 0;
          }
        }

        .vb-particle {
          position: absolute;
          bottom: 20%;
          width: 4px;
          height: 4px;
          background: rgba(230, 57, 70, 0.5);
          border-radius: 50%;
          animation: vb-float-up linear infinite;
          box-shadow: 0 0 6px rgba(230, 57, 70, 0.3);
        }

        .vb-particle-1 { left: 15%; animation-duration: 5s; animation-delay: 0s; }
        .vb-particle-2 { left: 25%; animation-duration: 7s; animation-delay: 1.2s; width: 3px; height: 3px; }
        .vb-particle-3 { left: 40%; animation-duration: 6s; animation-delay: 0.5s; }
        .vb-particle-4 { left: 55%; animation-duration: 8s; animation-delay: 2s; width: 5px; height: 5px; }
        .vb-particle-5 { left: 65%; animation-duration: 5.5s; animation-delay: 3s; }
        .vb-particle-6 { left: 75%; animation-duration: 7.5s; animation-delay: 0.8s; width: 3px; height: 3px; }
        .vb-particle-7 { left: 85%; animation-duration: 6.5s; animation-delay: 1.5s; }
        .vb-particle-8 { left: 50%; animation-duration: 9s; animation-delay: 4s; width: 6px; height: 6px; }

        @keyframes vb-glow-sweep {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .vb-glow-line {
          background: linear-gradient(90deg, transparent 0%, transparent 40%, rgba(230,57,70,0.4) 50%, transparent 60%, transparent 100%);
          background-size: 200% 100%;
          animation: vb-glow-sweep 4s ease-in-out infinite;
        }

        @keyframes vb-text-glow {
          0%, 100% { text-shadow: 0 0 20px rgba(230, 57, 70, 0.2); }
          50% { text-shadow: 0 0 40px rgba(230, 57, 70, 0.5), 0 0 80px rgba(230, 57, 70, 0.15); }
        }
        .vb-highlight {
          animation: vb-text-glow 3s ease-in-out infinite;
        }

        @keyframes vb-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(230, 57, 70, 0.6); transform: translateX(-50%) scale(1); }
          50% { box-shadow: 0 0 0 8px rgba(230, 57, 70, 0); transform: translateX(-50%) scale(1.5); }
        }
        .vb-pulse-dot {
          animation: vb-pulse 2s ease-in-out infinite;
        }

        @keyframes vb-fade-in-tracking {
          0% { opacity: 0; letter-spacing: 1.5em; }
          100% { opacity: 0.4; letter-spacing: 1em; }
        }
        .vb-subtitle {
          animation: vb-fade-in-tracking 1.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};
