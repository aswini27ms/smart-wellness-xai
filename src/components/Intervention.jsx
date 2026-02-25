// src/components/Intervention.jsx
import React from 'react';
import { Compass, Wind, Users, HeartPulse } from 'lucide-react';

export default function Intervention({ driftStatus }) {
  if (!driftStatus?.isDrift) return null;

  const suggestions = [
    { 
      title: "Box Breathing", 
      icon: <Wind />, 
      text: "4 seconds in, 4 hold, 4 out.", 
      gradient: "from-blue-500 to-cyan-500",
      lightGradient: "from-blue-500/20 to-cyan-500/20",
      hoverShadow: "shadow-blue-500/40"
    },
    { 
      title: "Social Connect", 
      icon: <Users />, 
      text: "Text one friend you trust.", 
      gradient: "from-purple-500 to-pink-500",
      lightGradient: "from-purple-500/20 to-pink-500/20",
      hoverShadow: "shadow-purple-500/40"
    },
    { 
      title: "Gentle Movement", 
      icon: <Compass />, 
      text: "A 10-minute walk outside.", 
      gradient: "from-emerald-500 to-teal-500",
      lightGradient: "from-emerald-500/20 to-teal-500/20",
      hoverShadow: "shadow-emerald-500/40"
    }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-xl bg-red-500/20 border border-red-500/30 group hover:bg-red-500/30 transition-colors duration-300">
          <HeartPulse className="text-red-400 animate-pulse w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
        </div>
        <h3 className="font-bold text-lg text-white">Personalized Micro-Interventions</h3>
      </div>
      
      <div className="grid grid-cols-1 gap-3">
        {suggestions.map((item, idx) => (
          <div 
            key={idx}
            className={`group relative overflow-hidden p-5 rounded-2xl backdrop-blur-xl transition-all cursor-pointer border-2 duration-300 hover:scale-105 hover:${item.hoverShadow}`}
            style={{
              borderColor: `rgba(${item.gradient.includes('blue') ? '59, 130, 246' : item.gradient.includes('purple') ? '168, 85, 247' : '16, 185, 129'}, 0.5)`,
              background: `linear-gradient(135deg, rgba(${item.gradient.includes('blue') ? '59, 130, 246' : item.gradient.includes('purple') ? '168, 85, 247' : '16, 185, 129'}, 0.1) 0%, rgba(${item.gradient.includes('cyan') ? '34, 211, 238' : item.gradient.includes('pink') ? '236, 72, 153' : '45, 212, 191'}, 0.05) 100%)`
            }}
          >
            {/* Animated background on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
            
            {/* Glow effect on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
              style={{
                boxShadow: `inset 0 0 20px ${item.gradient.includes('blue') ? 'rgba(59, 130, 246, 0.2)' : item.gradient.includes('purple') ? 'rgba(168, 85, 247, 0.2)' : 'rgba(16, 185, 129, 0.2)'}`
              }}
            ></div>
            
            <div className="relative z-10 flex items-center gap-4">
              <div className={`p-3 rounded-xl text-white bg-gradient-to-br ${item.gradient} shadow-lg flex-shrink-0 group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                {item.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:${item.gradient === 'from-blue-500 to-cyan-500' ? 'from-blue-300 to-cyan-300' : item.gradient === 'from-purple-500 to-pink-500' ? 'from-purple-300 to-pink-300' : 'from-emerald-300 to-teal-300'} group-hover:bg-clip-text transition-all duration-300">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-300 group-hover:text-slate-100 transition-colors duration-300">{item.text}</p>
              </div>
              <div className="text-slate-500 group-hover:text-white transition-colors duration-300 text-xl">→</div>
            </div>
          </div>
        ))}
      </div>
      
      <p className="mt-4 text-[10px] text-slate-400 uppercase tracking-widest text-center font-semibold group-hover:text-slate-300 transition-colors">
        Non-Clinical Support • Privacy Preserved
      </p>
    </div>
  );
}