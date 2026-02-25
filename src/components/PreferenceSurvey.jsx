import React, { useEffect, useState } from 'react';
import { Sparkles, Save } from 'lucide-react';

const PreferenceSurvey = ({ currentPrefs, onSave }) => {
  const [hobbies, setHobbies] = useState(currentPrefs?.hobbies || '');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setHobbies(currentPrefs?.hobbies || '');
  }, [currentPrefs?.hobbies]);

  const handleSave = () => {
    onSave({ hobbies: hobbies.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div className="card-glow p-6 rounded-3xl bg-slate-900/40 border border-indigo-500/20 mb-8 animate-slide-up">
      <div className="flex items-center gap-3 mb-4">
        <Sparkles className="text-indigo-400" size={20} />
        <h3 className="text-sm font-black uppercase tracking-widest text-white">Calibrate AI Suggestions</h3>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="text-[10px] text-slate-500 font-bold uppercase ml-1">What is a hobby that makes you happy?</label>
          <input 
            type="text"
            value={hobbies}
            onChange={(e) => setHobbies(e.target.value)}
            className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-indigo-500 transition-all outline-none"
            placeholder="e.g., Playing Guitar, Coding, Gaming..."
          />
        </div>
        <button 
          onClick={handleSave}
          className={`flex items-center gap-2 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg ${
            saved
              ? 'bg-emerald-600 shadow-emerald-500/20'
              : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20'
          }`}
        >
          <Save size={16} /> {saved ? 'Updated' : 'Update AI'}
        </button>
      </div>
    </div>
  );
};

export default PreferenceSurvey;
