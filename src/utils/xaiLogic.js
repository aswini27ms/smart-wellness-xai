const tokenize = (note) => {
  return note
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length >= 3);
};

const extractTerms = (note) => {
  const tokens = tokenize(note);
  const terms = new Set();

  for (let i = 0; i < tokens.length; i += 1) {
    terms.add(tokens[i]);

    if (i + 1 < tokens.length) {
      terms.add(`${tokens[i]} ${tokens[i + 1]}`);
    }

    if (i + 2 < tokens.length) {
      terms.add(`${tokens[i]} ${tokens[i + 1]} ${tokens[i + 2]}`);
    }
  }

  return terms;
};

const pearsonCorrelation = (x, y) => {
  const n = x.length;
  if (n === 0 || y.length !== n) return 0;

  const meanX = x.reduce((sum, v) => sum + v, 0) / n;
  const meanY = y.reduce((sum, v) => sum + v, 0) / n;

  let numerator = 0;
  let denominatorX = 0;
  let denominatorY = 0;

  for (let i = 0; i < n; i += 1) {
    const dx = x[i] - meanX;
    const dy = y[i] - meanY;
    numerator += dx * dy;
    denominatorX += dx * dx;
    denominatorY += dy * dy;
  }

  const denominator = Math.sqrt(denominatorX * denominatorY);
  if (!denominator) return 0;

  return numerator / denominator;
};

const toTitleCase = (value) => {
  return value
    .split(' ')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
};

export const calculateCausalImpact = (history) => {
  const validEntries = (history || []).filter(
    (entry) => typeof entry?.score === 'number' && typeof entry?.note === 'string' && entry.note.trim().length > 0
  );

  if (validEntries.length < 5) return null;

  const scores = validEntries.map((entry) => entry.score);
  const globalAverage = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  const entryTerms = validEntries.map((entry) => extractTerms(entry.note));

  const vocabulary = new Set();
  entryTerms.forEach((terms) => {
    terms.forEach((term) => vocabulary.add(term));
  });

  const impacts = [];

  vocabulary.forEach((term) => {
    const presence = entryTerms.map((terms) => (terms.has(term) ? 1 : 0));
    const countWithTerm = presence.reduce((sum, val) => sum + val, 0);
    const countWithoutTerm = presence.length - countWithTerm;

    // Require repeated and contrasting samples to avoid noisy signals.
    if (countWithTerm < 2 || countWithoutTerm < 2) return;

    const scoresWithTerm = validEntries
      .filter((_, index) => presence[index] === 1)
      .map((entry) => entry.score);

    const avgWithTerm = scoresWithTerm.reduce((sum, score) => sum + score, 0) / scoresWithTerm.length;
    const percentDrop = ((globalAverage - avgWithTerm) / globalAverage) * 100;
    const correlation = pearsonCorrelation(presence, scores);

    if (percentDrop <= 0 || correlation >= 0) return;

    impacts.push({
      word: toTitleCase(term),
      correlation,
      percentDrop,
      occurrences: countWithTerm
    });
  });

  if (!impacts.length) return null;

  impacts.sort((a, b) => {
    if (a.correlation !== b.correlation) return a.correlation - b.correlation;
    return b.percentDrop - a.percentDrop;
  });

  const topImpact = impacts[0];

  return {
    word: topImpact.word,
    correlation: Math.abs(topImpact.correlation).toFixed(2),
    percentDrop: Math.max(1, Math.round(topImpact.percentDrop)),
    occurrences: topImpact.occurrences
  };
};
