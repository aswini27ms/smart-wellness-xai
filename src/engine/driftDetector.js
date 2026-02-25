// src/engine/driftDetector.js
import { getZScore } from './statistics';

/**
 * Detects if the user is experiencing sustained emotional drift.
 * @param {Array} recentMoods - Array of recent mood scores (e.g., last 7 days)
 * @param {Object} baseline - The object containing { avg, deviation }
 * @param {Number} threshold - Z-score threshold (default -1.5 for negative drift)
 * @param {Number} consecutiveDays - How many days must stay below threshold
 */
export const detectSustainedDrift = (recentMoods, baseline, threshold = -1.5, consecutiveDays = 3) => {
  if (!baseline || recentMoods.length < consecutiveDays) {
    return { isDrift: false, reason: "Insufficient data for drift analysis." };
  }

  // Calculate Z-scores for the most recent window
  const recentZScores = recentMoods
    .slice(-consecutiveDays)
    .map(mood => getZScore(mood, baseline));

  // Check if ALL days in the window are below the threshold
  const isSustainedNegative = recentZScores.every(z => z <= threshold);

  if (isSustainedNegative) {
    return {
      isDrift: true,
      type: "Negative Drift",
      severity: Math.abs(Math.min(...recentZScores)).toFixed(2),
      explanation: `Your mood has been significantly lower than your usual baseline for ${consecutiveDays} consecutive days.`
    };
  }

  return { isDrift: false, reason: "Mood is within normal variance." };
};

/**
 * Calculates emotional volatility (Standard Deviation of recent entries)
 */
export const getVolatility = (recentMoods) => {
  if (recentMoods.length < 2) return 0;
  const mean = recentMoods.reduce((a, b) => a + b) / recentMoods.length;
  const variance = recentMoods.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / recentMoods.length;
  return Math.sqrt(variance);
};