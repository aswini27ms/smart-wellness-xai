import React from 'react';

const History = ({ moodHistory, onDelete }) => {
  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Mood History
          </h2>
          <p className="text-slate-400">Review and manage your previous wellness logs.</p>
        </div>
        <div className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-300 text-sm">
          Total Logs: {moodHistory.length}
        </div>
      </div>

      <div className="card-glow overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 border-b border-white/10">
              <th className="px-6 py-4 text-sm font-semibold text-indigo-300">Date & Time</th>
              <th className="px-6 py-4 text-sm font-semibold text-indigo-300">Mood Score</th>
              <th className="px-6 py-4 text-sm font-semibold text-indigo-300">Notes / Context</th>
              <th className="px-6 py-4 text-sm font-semibold text-indigo-300">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {moodHistory.length > 0 ? (
              moodHistory.slice().reverse().map((entry) => (
                <tr key={entry.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-4 text-sm text-slate-300">
                    {new Date(entry.timestamp).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      entry.score > 7 ? 'bg-green-500/20 text-green-400' : 
                      entry.score > 4 ? 'bg-blue-500/20 text-blue-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      Score: {entry.score}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400 italic">
                    {entry.note || "No context provided"}
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => onDelete(entry.id)}
                      className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 transition-all"
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                  No logs found. Start by adding a mood entry on the Dashboard.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default History;