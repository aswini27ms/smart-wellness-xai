import React from 'react';
import {
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, AreaChart, Area
} from 'recharts';
import { Activity, TrendingDown, ShieldCheck } from 'lucide-react';

const Dashboard = ({ moodHistory, baseline, driftStatus }) => {

  // Custom Tooltip for Professional Look
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/90 p-4 rounded-xl border border-indigo-500/30 shadow-2xl backdrop-blur-xl relative z-50">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            {new Date(payload[0].payload.timestamp).toLocaleDateString()}
          </p>
          <p className="text-lg font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent mt-1">
            Score: {payload[0].value} / 10
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          icon={<Activity size={20} className="text-indigo-400" />}
          title="Current Average"
          value={baseline ? baseline.avg.toFixed(1) : '---'}
          subtitle="Your personal baseline"
        />
        <StatCard
          icon={<TrendingDown size={20} className={driftStatus?.isDrift ? 'text-red-400' : 'text-emerald-400'} />}
          title="Drift Status"
          value={driftStatus?.isDrift ? 'Drift' : 'Stable'}
          subtitle={driftStatus?.isDrift ? 'Needs Attention' : 'Healthy Range'}
        />
        <StatCard
          icon={<ShieldCheck size={20} className="text-teal-400" />}
          title="Privacy"
          value="Local Only"
          subtitle="On-device encryption"
        />
      </div>

      {/* Main Chart Section */}
      <div className="card-glow p-8 rounded-3xl backdrop-blur-xl relative overflow-hidden">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="text-2xl font-black text-white tracking-tight">Emotional Drift Analysis</h3>
            <p className="text-sm text-slate-400 mt-1 font-medium">Visualizing behavior vs. personal thresholds</p>
          </div>
          <div className="flex items-center gap-4 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]"></span>
              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter">Mood</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-slate-500"></span>
              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter">Baseline</span>
            </div>
          </div>
        </div>

        <div className="h-[320px] w-full min-w-0 mt-4">
          {moodHistory?.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%" minWidth={280} minHeight={320}>
              <AreaChart data={moodHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="timestamp" hide />
                <YAxis domain={[0, 10]} stroke="rgba(255,255,255,0.3)" fontSize={10} tickCount={6} />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(99, 102, 241, 0.2)', strokeWidth: 2 }} />

                {baseline && (
                  <ReferenceLine
                    y={baseline.avg}
                    stroke="#64748b"
                    strokeDasharray="5 5"
                    strokeWidth={1}
                  />
                )}

                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#818cf8"
                  strokeWidth={4}
                  fillOpacity={1}
                  fill="url(#colorMood)"
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-2xl bg-white/[0.02]">
              <Activity className="text-slate-600 mb-2 opacity-20" size={48} />
              <p className="text-slate-500 text-sm font-medium">No data available for visualization</p>
            </div>
          )}
        </div>
      </div>
      
      {/* REMOVED: CorrelationCard and Insight div from here. 
          They are now managed exclusively by App.jsx to prevent duplicates. */}
    </div>
  );
};

const StatCard = ({ icon, title, value, subtitle }) => (
  <div className="card-glow p-5 rounded-2xl group hover:border-indigo-500/50 transition-all duration-300">
    <div className="flex items-center gap-4">
      <div className="p-3 rounded-xl bg-white/5 group-hover:bg-indigo-500/10 transition-colors">
        {icon}
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">{title}</p>
        <p className="text-xl font-black text-white mt-0.5">{value}</p>
        <p className="text-[10px] text-slate-500 font-medium mt-0.5">{subtitle}</p>
      </div>
    </div>
  </div>
);

export default Dashboard;
