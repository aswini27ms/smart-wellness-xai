import React from 'react';
import { Activity } from 'lucide-react';

const DeepInsights = ({ insights }) => {
  if (!insights) {
    return (
      <div className="card-glow p-8 rounded-[2rem] bg-[#0f172a]/40 border border-white/5 space-y-4">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400">
            <Activity size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Neural Deep Insights</h3>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Advanced Behavioral Architecture</p>
          </div>
        </div>
        <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-6 text-slate-400 text-sm">
          Deep Insights unlock after at least 10 logged mood entries. Keep logging to generate volatility, stability, and time-bias analytics.
        </div>
      </div>
    );
  }

  return (
    <div className="card-glow p-8 rounded-[2rem] bg-[#0f172a]/40 border border-white/5 space-y-6">
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400">
          <Activity size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Neural Deep Insights</h3>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Advanced Behavioral Architecture</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric 1: Volatility */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
          <p className="text-[10px] text-slate-500 font-bold mb-1">VOLATILITY INDEX</p>
          <p className="text-2xl font-black text-white">{insights.volatility}</p>
          <div className="w-full h-1 bg-white/10 mt-2 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-500" 
              style={{ width: `${Math.min(insights.volatility * 20, 100)}%` }} 
            />
          </div>
        </div>

        {/* Metric 2: Stability Score */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
          <p className="text-[10px] text-slate-500 font-bold mb-1">STABILITY SCORE</p>
          <p className="text-2xl font-black text-emerald-400">{insights.stabilityScore}%</p>
          <p className="text-[10px] text-slate-400 mt-1">{insights.message}</p>
        </div>

        {/* Metric 3: Time Bias */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
          <p className="text-[10px] text-slate-500 font-bold mb-1">PEAK PERFORMANCE</p>
          <p className="text-2xl font-black text-indigo-400">{insights.bias}</p>
          <p className="text-[10px] text-slate-400 mt-1">Based on weekly timestamp analysis</p>
        </div>
      </div>
    </div>
  );
};

export default DeepInsights;
