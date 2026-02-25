import React from 'react';
import { Calendar, AlertTriangle, ShieldCheck } from 'lucide-react';

const ForecastCard = ({ forecast, userPrefs }) => {
  if (!forecast) return null;

  return (
    <div className="card-glow p-6 rounded-3xl bg-slate-900/40 border border-amber-500/20 relative overflow-hidden">
      {/* Risk Indicator Flare */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[50px] pointer-events-none" />
      
      <div className="flex items-start justify-between mb-6">
        <div className="flex gap-4">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
            <Calendar size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Stability Forecast</h3>
            <p className="text-[10px] text-amber-500/70 font-black uppercase tracking-widest">Predictive Risk Analysis</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10">
          <AlertTriangle className="text-amber-500" size={20} />
          <p className="text-sm text-slate-200">
            Incoming Risk: <span className="font-bold text-amber-400">{forecast.riskDay}</span> identified as a low-stability window (Avg: {forecast.riskScore}).
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
          <div className="flex items-center gap-3 mb-2">
            <ShieldCheck className="text-emerald-500" size={18} />
            <p className="text-xs font-bold text-white uppercase tracking-tighter">Prevention Strategy</p>
          </div>
          <p className="text-sm text-slate-400 italic">
            "To offset the {forecast.riskDay} drift, front-load your {userPrefs?.hobbies || 'hobbies'} on {forecast.riskDay} morning."
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForecastCard;