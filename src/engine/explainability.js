export const generateDeepInsights = (history, baseline) => {
  if (history.length < 10) return null;

  const scores = history.map(h => h.score);
  
  // 1. Calculate Volatility (Standard Deviation)
  const mean = scores.reduce((a, b) => a + b) / scores.length;
  const variance = scores.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / scores.length;
  const volatility = Math.sqrt(variance);

  // 2. Weekend vs Weekday Bias
  const weekendLogs = history.filter(h => [0, 6].includes(new Date(h.timestamp).getDay()));
  const weekdayLogs = history.filter(h => ![0, 6].includes(new Date(h.timestamp).getDay()));
  
  const weekendAvg = weekendLogs.length ? weekendLogs.reduce((a, b) => a + b.score, 0) / weekendLogs.length : 0;
  const weekdayAvg = weekdayLogs.length ? weekdayLogs.reduce((a, b) => a + b.score, 0) / weekdayLogs.length : 0;

  return {
    volatility: volatility.toFixed(2),
    bias: weekendAvg > weekdayAvg ? "Weekend High" : "Weekday High",
    stabilityScore: Math.max(0, 100 - (volatility * 20)).toFixed(0),
    message: volatility > 1.5 
      ? "Your emotional baseline is 'Turbulent'. Minor triggers are causing large swings." 
      : "Your baseline is 'Resilient'. You are absorbing stress without significant drift."
  };
};