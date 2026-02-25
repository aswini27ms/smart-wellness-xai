// src/engine/statistics.js
import { mean, std } from 'mathjs';

export const calculateBaseline = (history) => {
  if (history.length < 7) return null; // Wait for calibration
  return {
    avg: mean(history),
    deviation: std(history)
  };
};

export const getZScore = (currentValue, baseline) => {
    if (!baseline || baseline.deviation === 0) return 0;
    // Formula: (x - μ) / σ
    return (currentValue - baseline.avg) / baseline.deviation;
};
