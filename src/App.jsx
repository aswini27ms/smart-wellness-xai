import React, { useState, useMemo } from 'react';
import { useLocalData } from './hooks/useLocalData';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import MoodInput from './components/MoodInput';
import Intervention from './components/Intervention';
import CorrelationCard from './components/CorrelationCard';
import PreferenceSurvey from './components/PreferenceSurvey';
import DeepInsights from './components/DeepInsights';
import ForecastCard from './components/ForecastCard'; // New Component
import { generateDeepInsights } from './engine/explainability';
import { calculateForecast } from './engine/forecaster'; // New Logic

function App() {
  const { history, analysis, addEntry, prefs, savePrefs } = useLocalData();
  const [activePage, setActivePage] = useState('dashboard');

  // 1. Deep Structural Analysis
  const deepInsightsData = useMemo(() => {
    return generateDeepInsights(history, analysis.baseline);
  }, [history, analysis.baseline]);

  // 2. Predictive Risk Forecasting
  const forecastData = useMemo(() => {
    return calculateForecast(history);
  }, [history]);

  return (
    <div className="min-h-screen w-full bg-[#030712] text-slate-100 selection:bg-indigo-500/30 overflow-y-auto overflow-x-hidden custom-scrollbar">
      
      {/* ATMOSPHERIC BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px] animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/10 rounded-full blur-[120px] animate-blob animation-delay-4"></div>
      </div>

      <div className="relative z-50">
        <Navbar activePage={activePage} setActivePage={setActivePage} />
      </div>

      <main className="relative z-10 max-w-[1600px] mx-auto px-6 py-8">
        {activePage === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: The AI Strategy Suite */}
            <div className="lg:col-span-8 space-y-8 animate-slide-up">
              
              {/* Personalization & Hobbies */}
              <PreferenceSurvey currentPrefs={prefs} onSave={savePrefs} />

              {/* Central Visualization */}
              <div className="card-glow p-1 group hover:shadow-2xl transition-all duration-300 rounded-[2rem]">
                <Dashboard 
                  moodHistory={history} 
                  baseline={analysis.baseline} 
                  driftStatus={analysis.drift}
                />
              </div>

              {/* Predictive Layer: Incoming Risks */}
              {forecastData && (
                <ForecastCard forecast={forecastData} userPrefs={prefs} />
              )}

              {/* Causal Layer: Patterns & Actions */}
              <CorrelationCard 
                history={history} 
                userPrefs={prefs} 
                onAddEntry={addEntry} 
              />

              {/* Structural Layer: Deep Behavioral Insights */}
              <DeepInsights insights={deepInsightsData} />
            </div>

            {/* RIGHT COLUMN: Input & System Telemetry */}
            <div className="lg:col-span-4 space-y-8 animate-slide-up animation-delay-2">
              <MoodInput onSave={addEntry} />
              
              <Intervention driftStatus={analysis.drift} />
              
              {/* XAI Neural Status Card */}
              <div className="group card-glow p-6 stat-card-gradient rounded-2xl border border-white/5">
                <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-4">Neural Engine Status</h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </span>
                    <span className="text-sm font-semibold tracking-tight">Causal Model Active</span>
                  </div>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">
                    {history.length > 14 ? 'Predictive' : 'Learning'}
                  </span>
                </div>
                
                <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-end">
                   <div>
                     <p className="text-[9px] text-slate-500 uppercase font-bold tracking-tighter">Stability Confidence</p>
                     <p className="text-xl font-black text-white">{deepInsightsData?.stabilityScore || '--'}%</p>
                   </div>
                   <div className="text-right">
                     <p className="text-[9px] text-slate-500 uppercase font-bold tracking-tighter">Risk Assessment</p>
                     <p className="text-xs font-bold text-amber-400 uppercase tracking-tighter">
                       {forecastData ? 'Cycle Found' : 'Incomplete'}
                     </p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === 'insights' && (
          <div className="max-w-5xl mx-auto space-y-8 animate-slide-up">
            <DeepInsights insights={deepInsightsData} />
            {forecastData && <ForecastCard forecast={forecastData} userPrefs={prefs} />}
          </div>
        )}
      </main>
      
      <div className="h-20"></div>
    </div>
  );
}

export default App;