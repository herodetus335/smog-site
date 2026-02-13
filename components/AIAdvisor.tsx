
import React, { useState } from 'react';
import { MessageSquare, Send, Loader2, Sparkles, AlertTriangle } from 'lucide-react';

export const AIAdvisor: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const getAdvice = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    try {
      const { GoogleGenAI } = await import("@google/genai");
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : '') || '';
      const ai = new GoogleGenAI({ apiKey });
      const modelResponse = await ai.models.generateContent({
        // Switched to gemini-3-pro-preview for advanced diagnostic reasoning
        model: 'gemini-3-pro-preview',
        contents: `Analyze this symptom: ${query}`,
        config: {
          // Moved persona details to systemInstruction for better structural separation
          systemInstruction: "You are the ViejoSmog AI Emissions Advisor, a professional emissions specialist and master mechanic with 30 years of experience in smog diagnostics and emissions compliance. Be professional, technical, yet helpful. Provide a detailed preliminary analysis and clear next steps. Always include a disclaimer that this is a preliminary analysis and professional in-person inspection at our facility is required for compliance certification.",
          temperature: 0.7,
        }
      });
      // Correctly accessing the text property directly on the response object
      setResponse(modelResponse.text || "I'm unable to provide a diagnosis at this moment. Please call our shop.");
    } catch (error) {
      console.error(error);
      setResponse("Diagnostic system offline. Please visit us for a manual inspection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 bg-[#0d0d0d] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#e63946]/50 to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-[#1a1a1a] border border-white/5 rounded-sm p-8 md:p-12 shadow-2xl">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-[#e63946]/10 rounded-full flex items-center justify-center">
              <Sparkles className="text-[#e63946] w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-oswald font-bold uppercase tracking-wide">AI Maintenance Advisor</h2>
              <p className="text-xs text-[#e63946] font-bold uppercase tracking-[0.2em]">Powered by Gemini</p>
            </div>
          </div>

          <p className="text-gray-400 mb-8 leading-relaxed">
            Hearing a strange noise or feeling a vibration? Describe the issue below and our expert AI will provide a preliminary technical analysis.
          </p>

          <div className="relative mb-6">
            <textarea 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., 'I hear a high-pitched squealing noise when I brake at low speeds...'"
              className="w-full bg-black border border-white/10 p-6 text-gray-300 focus:outline-none focus:border-[#e63946] transition-colors min-h-[120px] resize-none"
            />
            <button 
              onClick={getAdvice}
              disabled={isLoading}
              className="absolute bottom-4 right-4 bg-[#e63946] text-white px-6 py-3 rounded-sm font-bold uppercase text-xs tracking-widest flex items-center space-x-2 hover:bg-[#b91c1c] transition-all disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Analyze</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {response && (
            <div className="animate-fade-in bg-black/50 border-l-4 border-[#e63946] p-8 mt-8">
              <div className="flex items-start space-x-4">
                <AlertTriangle className="w-6 h-6 text-[#e63946] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-[#e63946] font-oswald font-bold uppercase mb-4 text-sm tracking-widest">Diagnostic Summary</h4>
                  <div className="text-gray-300 text-sm leading-loose whitespace-pre-wrap">
                    {response}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
      `}</style>
    </section>
  );
};
