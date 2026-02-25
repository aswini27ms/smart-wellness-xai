export const calculateForecast = (history) => {
  if (history.length < 14) return null; // Needs 2 weeks of data

  const dayScores = {};
  history.forEach(entry => {
    const day = new Date(entry.timestamp).toLocaleDateString('en-US', { weekday: 'long' });
    if (!dayScores[day]) dayScores[day] = [];
    dayScores[day].push(entry.score);
  });

  // Find the day with the lowest average
  const averages = Object.keys(dayScores).map(day => ({
    day,
    avg: dayScores[day].reduce((a, b) => a + b, 0) / dayScores[day].length
  }));

  const riskDay = averages.reduce((prev, curr) => (prev.avg < curr.avg) ? prev : curr);

  return {
    riskDay: riskDay.day,
    riskScore: riskDay.avg.toFixed(1),
    prediction: `Based on 14-day patterns, ${riskDay.day}s are your highest risk for emotional drift.`
  };
};