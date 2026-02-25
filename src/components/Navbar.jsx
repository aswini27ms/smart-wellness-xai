import React from 'react';
import ThemeToggle from './ThemeToggle';

const Navbar = ({ activePage, setActivePage }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'insights', label: 'Deep Insights', icon: '🧠' },
    { id: 'history', label: 'Log History', icon: '📅' },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10 px-8 py-4 flex justify-between items-center shadow-2xl">
      <div className="flex items-center gap-4 group">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 flex items-center justify-center text-2xl shadow-lg glow-pulse transition-transform duration-300 group-hover:scale-110 group-hover:shadow-indigo-500/50">
          🧠
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-white via-indigo-200 to-cyan-200 bg-clip-text text-transparent hover:via-cyan-200 duration-300">
            MindBaseline AI
          </h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-300 font-bold">XAI Wellness Engine</p>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`group relative flex items-center gap-2 px-5 py-2 rounded-lg transition-all duration-300 overflow-hidden
              ${
                activePage === item.id 
                ? 'bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 text-white border border-indigo-500/50 shadow-lg shadow-indigo-500/20' 
                : 'text-slate-400 hover:text-white border border-transparent hover:border-indigo-500/30'
              }`}
          >
            {/* Animated background for non-active items */}
            {activePage !== item.id && (
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/0 to-cyan-500/0 group-hover:from-indigo-500/10 group-hover:to-cyan-500/10 transition-all duration-300"></div>
            )}
            
            <span className="text-lg transition-transform duration-300 group-hover:scale-125">{item.icon}</span>
            <span className="font-medium relative z-10">{item.label}</span>

            {/* Active indicator */}
            {activePage === item.id && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-400 to-cyan-300 animate-pulse"></div>
            )}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        
        <div className="h-8 w-[1px] bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
        <div className="group relative w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center text-sm font-bold text-white cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/50">
          JD
          <div className="absolute inset-0 rounded-full border border-white/20 group-hover:border-white/40 transition-colors duration-300"></div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;