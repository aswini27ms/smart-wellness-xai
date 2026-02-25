// src/components/MoodInput.jsx
import React, { useState } from 'react';
import { Smile, Meh, Sun, CloudRain } from 'lucide-react';

export default function MoodInput({ onSave }) {
  const [value, setValue] = useState(5);
  const [note, setNote] = useState('');

  const getMoodColor = (val) => {
    if (val <= 3) return { gradient: 'from-blue-500 to-cyan-400', text: 'text-blue-400', light: 'from-blue-500/20 to-cyan-500/20' };
    if (val <= 5) return { gradient: 'from-slate-400 to-slate-300', text: 'text-slate-300', light: 'from-slate-500/20 to-slate-400/20' };
    if (val <= 8) return { gradient: 'from-emerald-500 to-teal-400', text: 'text-emerald-400', light: 'from-emerald-500/20 to-teal-500/20' };
    return { gradient: 'from-yellow-400 to-orange-400', text: 'text-yellow-300', light: 'from-yellow-500/20 to-orange-500/20' };
  };

  const getEmoji = (val) => {
    if (val <= 3) return <CloudRain className={`w-16 h-16 ${getMoodColor(val).text} animate-float`} />;
    if (val <= 5) return <Meh className={`w-16 h-16 ${getMoodColor(val).text} animate-float`} />;
    if (val <= 8) return <Smile className={`w-16 h-16 ${getMoodColor(val).text} animate-float`} />;
    return <Sun className={`w-16 h-16 ${getMoodColor(val).text} animate-float`} />;
  };

  const moodColor = getMoodColor(value);

  const handleSave = () => {
    onSave(value, note.trim());
    setNote('');
  };

  return (
    <div className={`card-glow p-8 rounded-3xl backdrop-blur-xl relative overflow-hidden group border-2 transition-all duration-300`}
      style={{
        borderColor: `rgba(${value <= 3 ? '59, 130, 246' : value <= 5 ? '148, 163, 184' : value <= 8 ? '16, 185, 129' : '250, 204, 21'}, 0.3)`,
        background: `linear-gradient(135deg, rgba(${value <= 3 ? '59, 130, 246' : value <= 5 ? '148, 163, 184' : value <= 8 ? '16, 185, 129' : '250, 204, 21'}, 0.05) 0%, rgba(${value <= 3 ? '34, 211, 238' : value <= 5 ? '100, 116, 139' : value <= 8 ? '45, 212, 191' : '251, 146, 60'}, 0.05) 100%)`
      }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${moodColor.light} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

      <div className="relative z-10">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
            {getEmoji(value)}
          </div>
          <h3 className={`text-3xl font-black bg-gradient-to-r ${moodColor.gradient} bg-clip-text text-transparent`}>
            How are you feeling?
          </h3>
          <p className="text-slate-400 mt-2 font-medium">Scale of 1 (Low) to 10 (High)</p>
        </div>

        <div className="relative mb-6">
          <div className={`absolute inset-0 bg-gradient-to-r ${moodColor.gradient} rounded-lg opacity-0 group-hover:opacity-20 blur transition-opacity duration-300`}></div>
          <input
            type="range" min="1" max="10" step="0.5"
            value={value}
            onChange={(e) => setValue(parseFloat(e.target.value))}
            className="relative w-full h-3 bg-gradient-to-r from-slate-600 to-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500 transition-all hover:h-4"
          />
          <div className="mt-3 flex justify-between text-xs font-bold text-slate-500">
            <span>1</span>
            <span className={`bg-gradient-to-r ${moodColor.gradient} bg-clip-text text-transparent font-black text-lg`}>{value.toFixed(1)}</span>
            <span>10</span>
          </div>
        </div>

        <div className="mb-6">
          <label htmlFor="note" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Notes / Context
          </label>
          <textarea
            id="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Example: late night work, poor sleep, too much coffee"
            className="w-full min-h-[90px] rounded-xl bg-slate-900/60 border border-white/10 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/60"
          />
        </div>

        <button
          onClick={handleSave}
          className={`relative w-full py-4 bg-gradient-to-r ${moodColor.gradient} text-white font-bold rounded-2xl transition-all transform active:scale-95 duration-200 overflow-hidden group/btn hover:shadow-2xl`}
          style={{
            boxShadow: `0 0 30px rgba(${value <= 3 ? '59, 130, 246' : value <= 5 ? '148, 163, 184' : value <= 8 ? '16, 185, 129' : '250, 204, 21'}, 0.4)`
          }}
        >
          <div className="absolute inset-0 bg-white/0 group-hover/btn:bg-white/10 transition-colors duration-300"></div>
          <span className="relative">Log Daily Entry</span>
        </button>
      </div>
    </div>
  );
}
