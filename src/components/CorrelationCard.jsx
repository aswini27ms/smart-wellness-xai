import React, { useState, useEffect } from 'react';
import { calculateCausalImpact } from '../utils/xaiLogic';
import { Zap, BrainCircuit, Sparkles, CheckCircle2 } from 'lucide-react';

const CorrelationCard = ({ history, userPrefs, onAddEntry }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [wasCompleted, setWasCompleted] = useState(false);
  const impact = calculateCausalImpact(history);

  useEffect(() => {
    if (history?.length > 0) {
      setIsAnalyzing(true);
      const timer = setTimeout(() => setIsAnalyzing(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [history?.length]);

  const handleRecovery = () => {
    if (!userPrefs?.hobbies) return;
    
    // Log a recovery entry: High score (9.0) and a specific note
    onAddEntry(9.0, `Recovery Session: ${userPrefs.hobbies}`);
    
    // UI Feedback
    setWasCompleted(true);
    setTimeout(() => setWasCompleted(false), 3000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-up">
      
      {/* CARD 1: CAUSAL INSIGHT */}
      <div className="relative group overflow-hidden rounded-3xl bg-slate-900/40 border border-white/5 p-6 backdrop-blur-xl transition-all hover:border-indigo-500/40">
        <div className="absolute -inset-px bg-gradient-to-r from-indigo-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
              <BrainCircuit size={20} className={isAnalyzing ? "animate-pulse" : ""} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500/60">Correlation Matrix</span>
          </div>

          <h4 className="text-white font-bold text-lg mb-2">Causal Insight</h4>
          
          {isAnalyzing ? (
            <div className="space-y-2 animate-pulse">
              <div className="h-4 bg-white/5 rounded w-3/4"></div>
              <div className="h-4 bg-white/5 rounded w-1/2"></div>
            </div>
          ) : !impact ? (
            <p className="text-sm text-slate-500 leading-relaxed italic">
              Awaiting pattern repetition. Log notes like "work" or "stress" to see impact.
            </p>
          ) : (
            <div className="space-y-4">
              <p className="text-slate-300 text-sm leading-relaxed">
                The model identified that <span className="text-indigo-400 font-bold">"{impact.word}"</span> correlates with a 
                <span className="mx-1 text-red-400 font-bold underline decoration-red-400/30">{impact.percentDrop}% mood decline</span>.
              </p>
              
              <div className="pt-2">
                <div className="flex justify-between text-[10px] text-slate-500 mb-1 font-bold">
                  <span>MODEL CONFIDENCE</span>
                  <span>{Math.min(history.length * 10, 98)}%</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500 transition-all duration-1000 shadow-[0_0_8px_rgba(99,102,241,0.8)]" 
                    style={{ width: `${Math.min(history.length * 10, 98)}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CARD 2: AI PRESCRIPTION WITH ACTION BUTTON */}
      <div className="relative group overflow-hidden rounded-3xl bg-slate-900/40 border border-emerald-500/20 p-6 backdrop-blur-xl transition-all hover:border-emerald-500/40 shadow-[0_0_30px_rgba(16,185,129,0.05)]">
        <div className="absolute -inset-px bg-gradient-to-r from-emerald-500/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {impact ? <Zap size={20} /> : <Sparkles size={20} />}
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500/60 tracking-widest">AI Prescription</span>
          </div>

          <h4 className="text-white font-bold text-lg mb-2">Personalized Advice</h4>
          
          <div className="text-sm text-slate-300 leading-relaxed mb-6">
            {impact ? (
              <div className="space-y-3">
                <p>Since <span className="text-red-400 font-bold">"{impact.word}"</span> is pulling your baseline down, the model suggests an immediate pivot.</p>
                {userPrefs?.hobbies && (
                  <div className="p-3 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 text-emerald-100/90 italic">
                    "Engaging in <span className="text-emerald-400 font-bold uppercase">{userPrefs.hobbies}</span> now can help neutralize the {impact.word} fatigue."
                  </div>
                )}
              </div>
            ) : (
              <p>{userPrefs?.hobbies ? `Keep engaging in ${userPrefs.hobbies} to maintain stability.` : "Add your hobbies to unlock specific recovery activities."}</p>
            )}
          </div>

          {/* THE ACTION BUTTON */}
          {impact && userPrefs?.hobbies && (
            <button
              onClick={handleRecovery}
              disabled={wasCompleted}
              className={`mt-auto flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all ${
                wasCompleted 
                ? "bg-emerald-500 text-white" 
                : "bg-white/5 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              }`}
            >
              {wasCompleted ? (
                <><CheckCircle2 size={16} /> Recovery Logged</>
              ) : (
                <><Sparkles size={16} /> I did {userPrefs.hobbies}</>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CorrelationCard;