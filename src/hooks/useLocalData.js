import { useState, useEffect } from 'react';
import { db } from '../db';
import { calculateBaseline } from '../engine/statistics';
import { detectSustainedDrift } from '../engine/driftDetector';
import { generateDeepInsights } from '../engine/explainability';

export function useLocalData() {
  const [history, setHistory] = useState([]);
  const [analysis, setAnalysis] = useState({ baseline: null, drift: null, insights: null });
  const [prefs, setPrefs] = useState({ hobbies: '' });

  // Load data from Local Database on mount
  const loadData = async () => {
    const allLogs = await db.moodLogs.toArray();
    setHistory(allLogs);

    if (allLogs.length >= 7) {
      const scores = allLogs.map((l) => l.score);
      const baseline = calculateBaseline(scores);
      const drift = detectSustainedDrift(scores, baseline);
      const insights = generateDeepInsights(allLogs, baseline);

      setAnalysis({ baseline, drift, insights });
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Load preferences after mount. Keeping localStorage outside hook init avoids
  // render-time exceptions that can destabilize hook state during refresh.
  useEffect(() => {
    try {
      const saved = localStorage.getItem('user_prefs');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setPrefs(parsed);
        }
      }
    } catch (error) {
      console.warn('Failed to load user preferences:', error);
    }
  }, []);

  const savePrefs = (newPrefs) => {
    setPrefs(newPrefs);
    try {
      localStorage.setItem('user_prefs', JSON.stringify(newPrefs));
    } catch (error) {
      console.warn('Failed to save user preferences:', error);
    }
  };

  const addEntry = async (score, note = '') => {
    const newEntry = {
      score,
      note,
      date: new Date().toLocaleDateString(),
      timestamp: Date.now()
    };

    await db.moodLogs.add(newEntry);
    await loadData(); 
  };

  return { history, analysis, addEntry, prefs, savePrefs };
}
