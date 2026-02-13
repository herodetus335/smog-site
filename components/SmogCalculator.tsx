
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Wind, ChevronRight, ChevronLeft, Check } from 'lucide-react';

/* ── Scoring Algorithm ── */
function calculateSmogScore(data: {
  vehicleYear: string;
  vehicleType: string;
  checkEngineLight: boolean | null;
  mileage: number;
  lastSmogCheck: string;
  symptoms: string[];
}): number {
  let score = 100;

  const year = parseInt(data.vehicleYear);
  const age = new Date().getFullYear() - year;
  if (age > 20) score -= 25;
  else if (age > 15) score -= 18;
  else if (age > 10) score -= 10;
  else if (age > 5) score -= 5;

  if (data.checkEngineLight === true) score -= 35;

  if (data.mileage > 200000) score -= 15;
  else if (data.mileage > 150000) score -= 10;
  else if (data.mileage > 100000) score -= 5;

  if (data.lastSmogCheck === 'never') score -= 10;
  else if (data.lastSmogCheck === '3yr+') score -= 8;
  else if (data.lastSmogCheck === '2yr') score -= 3;

  const symptomPenalties: Record<string, number> = {
    'excessive-smoke': 20,
    'rough-idle': 10,
    'poor-fuel-economy': 8,
    'failed-previous': 25,
    'gas-cap-issues': 5,
  };
  data.symptoms.forEach(s => {
    if (symptomPenalties[s]) score -= symptomPenalties[s];
  });

  if (data.symptoms.includes('none') && data.symptoms.length === 1) score = Math.min(score + 5, 100);

  return Math.max(0, Math.min(100, score));
}

function getRiskLevel(score: number) {
  if (score >= 70) {
    return {
      label: 'Likely to Pass',
      color: '#22c55e',
      bgColor: 'rgba(34, 197, 94, 0.1)',
      recommendation: 'Your vehicle appears to be in good shape for a smog check. Book your appointment with confidence!'
    };
  } else if (score >= 40) {
    return {
      label: 'May Need Attention',
      color: '#eab308',
      bgColor: 'rgba(234, 179, 8, 0.1)',
      recommendation: 'Some factors suggest your vehicle may need minor attention before testing. We recommend a pre-check inspection to identify and address any issues.'
    };
  } else {
    return {
      label: 'High Risk',
      color: '#ef4444',
      bgColor: 'rgba(239, 68, 68, 0.1)',
      recommendation: 'Several indicators suggest your vehicle may not pass. We strongly recommend an emissions repair consultation before testing to avoid paying for a failed test.'
    };
  }
}

/* ── Animated Counter Hook ── */
function useCountUp(end: number, duration: number, start: boolean): number {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    let rafId: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * end));
      if (progress < 1) rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [end, duration, start]);
  return value;
}

/* ── Symptom Options ── */
const symptomOptions = [
  { id: 'excessive-smoke', label: 'Excessive exhaust smoke' },
  { id: 'rough-idle', label: 'Rough idle' },
  { id: 'poor-fuel-economy', label: 'Poor fuel economy' },
  { id: 'failed-previous', label: 'Failed previous smog' },
  { id: 'gas-cap-issues', label: 'Gas cap issues' },
  { id: 'none', label: 'None of the above' },
];

/* ── Vehicle Type Options ── */
const vehicleTypes = ['Car', 'Truck', 'SUV', 'Hybrid'];

/* ── Generate Years ── */
const currentYear = new Date().getFullYear();
const years = Array.from({ length: currentYear - 1974 }, (_, i) => String(currentYear - i));

/* ── Circular Gauge ── */
const GaugeCircle: React.FC<{ score: number; color: string; animating: boolean }> = ({ score, color, animating }) => {
  const radius = 85;
  const circumference = 2 * Math.PI * radius;
  const animatedScore = useCountUp(score, 2000, animating);
  const offset = circumference * (1 - animatedScore / 100);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="200" height="200" className="transform -rotate-90">
        <circle cx="100" cy="100" r={radius} fill="none" stroke="#1a1a1a" strokeWidth="12" />
        <circle
          cx="100" cy="100" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="gauge-circle"
        />
      </svg>
      <div className="absolute text-center">
        <span className="text-5xl font-oswald font-bold text-white">{animatedScore}</span>
        <span className="text-xl text-white/40">/100</span>
      </div>
    </div>
  );
};

/* ── Main Component ── */
export const SmogCalculator: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Steps
  const [currentStep, setCurrentStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showEmailCapture, setShowEmailCapture] = useState(false);

  // Form data
  const [vehicleYear, setVehicleYear] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const [checkEngineLight, setCheckEngineLight] = useState<boolean | null>(null);
  const [mileage, setMileage] = useState(50000);
  const [lastSmogCheck, setLastSmogCheck] = useState('');
  const [symptoms, setSymptoms] = useState<string[]>([]);

  // Results
  const [score, setScore] = useState(0);
  const [scoreReady, setScoreReady] = useState(false);

  // Lead capture
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleIntersection = useCallback((entries: IntersectionObserverEntry[]) => {
    const [entry] = entries;
    if (entry.isIntersecting) setIsVisible(true);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersection, { threshold: 0.15 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [handleIntersection]);

  const toggleSymptom = (id: string) => {
    if (id === 'none') {
      setSymptoms(prev => prev.includes('none') ? [] : ['none']);
    } else {
      setSymptoms(prev => {
        const filtered = prev.filter(s => s !== 'none');
        return filtered.includes(id) ? filtered.filter(s => s !== id) : [...filtered, id];
      });
    }
  };

  const handleSubmit = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const finalScore = calculateSmogScore({
        vehicleYear, vehicleType, checkEngineLight, mileage, lastSmogCheck, symptoms,
      });
      setScore(finalScore);
      setIsAnalyzing(false);
      setShowResults(true);
      setTimeout(() => setScoreReady(true), 100);
    }, 2200);
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const canProceedStep1 = vehicleYear && vehicleType;
  const canProceedStep2 = checkEngineLight !== null && lastSmogCheck;
  const canProceedStep3 = symptoms.length > 0;

  const riskLevel = getRiskLevel(score);

  return (
    <section ref={sectionRef} id="calculator" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Smoke particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="smoke-particle"></div>
        <div className="smoke-particle"></div>
        <div className="smoke-particle"></div>
        <div className="smoke-particle"></div>
        <div className="smoke-particle"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`flex flex-col lg:flex-row gap-16 items-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          {/* LEFT: Headline */}
          <div className="w-full lg:w-5/12">
            <div className="flex items-center space-x-3 mb-4">
              <span className="h-px w-8 bg-[#e63946]"></span>
              <span className="text-[#e63946] text-sm font-bold uppercase tracking-widest">Free Assessment</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-oswald font-bold uppercase leading-tight mb-8">
              WILL YOUR CAR <br /><span className="text-[#e63946]">PASS?</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Find out in 60 seconds. Our smart emissions calculator analyzes your vehicle's profile to estimate your chances of passing a smog test.
            </p>
            <div className="flex items-center space-x-4 text-sm text-white/40">
              <Wind className="w-5 h-5 text-[#e63946]" />
              <span>Used by <strong className="text-white">5,000+</strong> drivers in California</span>
            </div>
          </div>

          {/* RIGHT: Interactive Form */}
          <div className="w-full lg:w-7/12">
            <div className="bg-[#1a1a1a] border border-white/5 p-8 md:p-12">

              {/* Step indicator */}
              {!showResults && !isAnalyzing && (
                <div className="flex items-center justify-center mb-10">
                  {[1, 2, 3].map(step => (
                    <React.Fragment key={step}>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-500 ${
                        currentStep >= step ? 'bg-[#e63946] text-white' : 'bg-white/5 text-white/30'
                      }`}>
                        {currentStep > step ? <Check className="w-5 h-5" /> : step}
                      </div>
                      {step < 3 && (
                        <div className={`w-16 md:w-24 h-px mx-2 transition-all duration-500 ${
                          currentStep > step ? 'bg-[#e63946]' : 'bg-white/10'
                        }`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}

              {/* STEP 1: Vehicle Info */}
              {currentStep === 1 && !showResults && !isAnalyzing && (
                <div className="step-content">
                  <h3 className="text-2xl font-oswald font-bold uppercase mb-8">Vehicle Information</h3>

                  <div className="mb-6">
                    <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Vehicle Year</label>
                    <select
                      value={vehicleYear}
                      onChange={e => setVehicleYear(e.target.value)}
                      className="w-full bg-[#111] border border-white/10 p-4 text-white focus:outline-none focus:border-[#e63946] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Select Year</option>
                      {years.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>

                  <div className="mb-8">
                    <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Vehicle Type</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {vehicleTypes.map(type => (
                        <button
                          key={type}
                          onClick={() => setVehicleType(type)}
                          className={`py-3 px-4 text-sm font-bold uppercase tracking-widest border transition-all duration-300 ${
                            vehicleType === type
                              ? 'bg-[#e63946] border-[#e63946] text-white'
                              : 'border-white/10 text-white/50 hover:border-white/30'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setCurrentStep(2)}
                    disabled={!canProceedStep1}
                    className="w-full bg-[#e63946] text-white py-4 font-bold uppercase tracking-widest hover:bg-[#b91c1c] transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    Next Step <ChevronRight className="ml-2 w-5 h-5" />
                  </button>
                </div>
              )}

              {/* STEP 2: Vehicle Health */}
              {currentStep === 2 && !showResults && !isAnalyzing && (
                <div className="step-content">
                  <h3 className="text-2xl font-oswald font-bold uppercase mb-8">Vehicle Health</h3>

                  <div className="mb-6">
                    <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Check Engine Light On?</label>
                    <div className="grid grid-cols-2 gap-3">
                      {[true, false].map(val => (
                        <button
                          key={String(val)}
                          onClick={() => setCheckEngineLight(val)}
                          className={`py-3 px-4 text-sm font-bold uppercase tracking-widest border transition-all duration-300 ${
                            checkEngineLight === val
                              ? val ? 'bg-[#ef4444] border-[#ef4444] text-white' : 'bg-[#22c55e] border-[#22c55e] text-white'
                              : 'border-white/10 text-white/50 hover:border-white/30'
                          }`}
                        >
                          {val ? 'Yes' : 'No'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-3">
                      Approximate Mileage: <span className="text-[#e63946]">{mileage.toLocaleString()} mi</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="300000"
                      step="5000"
                      value={mileage}
                      onChange={e => setMileage(Number(e.target.value))}
                      className="mileage-slider w-full"
                    />
                    <div className="flex justify-between text-xs text-white/20 mt-1">
                      <span>0</span>
                      <span>150k</span>
                      <span>300k</span>
                    </div>
                  </div>

                  <div className="mb-8">
                    <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Last Smog Check</label>
                    <select
                      value={lastSmogCheck}
                      onChange={e => setLastSmogCheck(e.target.value)}
                      className="w-full bg-[#111] border border-white/10 p-4 text-white focus:outline-none focus:border-[#e63946] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Select</option>
                      <option value="1yr">Within 1 year</option>
                      <option value="2yr">1-2 years ago</option>
                      <option value="3yr+">3+ years ago</option>
                      <option value="never">Never</option>
                    </select>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="flex-1 border border-white/10 text-white py-4 font-bold uppercase tracking-widest hover:bg-white/5 transition-all duration-300 flex items-center justify-center"
                    >
                      <ChevronLeft className="mr-2 w-5 h-5" /> Back
                    </button>
                    <button
                      onClick={() => setCurrentStep(3)}
                      disabled={!canProceedStep2}
                      className="flex-1 bg-[#e63946] text-white py-4 font-bold uppercase tracking-widest hover:bg-[#b91c1c] transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      Next Step <ChevronRight className="ml-2 w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Symptoms */}
              {currentStep === 3 && !showResults && !isAnalyzing && (
                <div className="step-content">
                  <h3 className="text-2xl font-oswald font-bold uppercase mb-2">Symptoms Check</h3>
                  <p className="text-gray-400 text-sm mb-8">Select any that apply to your vehicle.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {symptomOptions.map(opt => (
                      <button
                        key={opt.id}
                        onClick={() => toggleSymptom(opt.id)}
                        className={`p-4 text-left text-sm font-semibold border transition-all duration-300 flex items-center space-x-3 ${
                          symptoms.includes(opt.id)
                            ? opt.id === 'none'
                              ? 'bg-[#22c55e]/10 border-[#22c55e]/50 text-[#22c55e]'
                              : 'bg-[#e63946]/10 border-[#e63946]/50 text-[#e63946]'
                            : 'border-white/10 text-white/50 hover:border-white/30'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-sm border flex items-center justify-center flex-shrink-0 transition-all ${
                          symptoms.includes(opt.id)
                            ? opt.id === 'none' ? 'bg-[#22c55e] border-[#22c55e]' : 'bg-[#e63946] border-[#e63946]'
                            : 'border-white/20'
                        }`}>
                          {symptoms.includes(opt.id) && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="flex-1 border border-white/10 text-white py-4 font-bold uppercase tracking-widest hover:bg-white/5 transition-all duration-300 flex items-center justify-center"
                    >
                      <ChevronLeft className="mr-2 w-5 h-5" /> Back
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={!canProceedStep3}
                      className="flex-1 bg-[#e63946] text-white py-4 font-bold uppercase tracking-widest hover:bg-[#b91c1c] transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      Analyze My Vehicle
                    </button>
                  </div>
                </div>
              )}

              {/* ANALYZING STATE */}
              {isAnalyzing && (
                <div className="text-center py-16">
                  <div className="analyzing-ring w-24 h-24 mx-auto mb-8"></div>
                  <p className="text-xl font-oswald uppercase tracking-widest text-white mb-2">Analyzing Emissions Profile</p>
                  <p className="text-sm text-white/30">Evaluating {vehicleYear} {vehicleType}...</p>
                </div>
              )}

              {/* RESULTS */}
              {showResults && (
                <div className="results-content text-center">
                  <div className="mb-8">
                    <GaugeCircle score={score} color={riskLevel.color} animating={scoreReady} />
                  </div>

                  <div
                    className="inline-flex px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest mb-6"
                    style={{ backgroundColor: riskLevel.bgColor, color: riskLevel.color }}
                  >
                    {riskLevel.label}
                  </div>

                  <p className="text-gray-300 leading-relaxed mb-8 max-w-lg mx-auto">
                    {riskLevel.recommendation}
                  </p>

                  <button className="w-full bg-[#e63946] text-white py-4 font-bold uppercase tracking-widest hover:bg-[#b91c1c] transition-all duration-300 mb-4 animate-pulse-subtle">
                    Book Your Smog Check Now
                  </button>
                  <button
                    onClick={() => setShowEmailCapture(true)}
                    className="w-full border border-white/10 text-white py-4 font-bold uppercase tracking-widest hover:bg-white/5 transition-all duration-300"
                  >
                    Get a Free Consultation
                  </button>

                  {/* Email Capture */}
                  {showEmailCapture && !submitted && (
                    <form onSubmit={handleLeadSubmit} className="mt-8 p-8 bg-black/50 border border-[#e63946]/20 text-left">
                      <h4 className="text-xl font-oswald font-bold uppercase mb-2">Get Your Detailed Report</h4>
                      <p className="text-gray-400 text-sm mb-6">Plus $10 off your next smog check</p>
                      <input
                        type="text"
                        placeholder="Name"
                        value={leadName}
                        onChange={e => setLeadName(e.target.value)}
                        required
                        className="w-full bg-[#111] border border-white/10 p-4 mb-3 text-white text-sm focus:outline-none focus:border-[#e63946] transition-colors"
                      />
                      <input
                        type="email"
                        placeholder="Email"
                        value={leadEmail}
                        onChange={e => setLeadEmail(e.target.value)}
                        required
                        className="w-full bg-[#111] border border-white/10 p-4 mb-3 text-white text-sm focus:outline-none focus:border-[#e63946] transition-colors"
                      />
                      <input
                        type="tel"
                        placeholder="Phone (optional)"
                        value={leadPhone}
                        onChange={e => setLeadPhone(e.target.value)}
                        className="w-full bg-[#111] border border-white/10 p-4 mb-4 text-white text-sm focus:outline-none focus:border-[#e63946] transition-colors"
                      />
                      <button
                        type="submit"
                        className="w-full bg-[#e63946] text-white py-4 font-bold uppercase tracking-widest hover:bg-[#b91c1c] transition-all duration-300"
                      >
                        Send My Report
                      </button>
                    </form>
                  )}

                  {submitted && (
                    <div className="mt-8 p-8 bg-[#22c55e]/10 border border-[#22c55e]/30 text-center">
                      <Check className="w-10 h-10 text-[#22c55e] mx-auto mb-3" />
                      <p className="text-[#22c55e] font-bold uppercase tracking-widest text-sm">Report sent! Check your inbox.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
