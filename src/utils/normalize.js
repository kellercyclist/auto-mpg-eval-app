function normalizeText(value) {
  if (typeof value !== 'string') return undefined;
  return value.trim().toLowerCase();
}

function brandMatches(vehicle, brand) {
  const normalizedBrand = normalizeText(brand);
  return normalizeText(vehicle.brand) === normalizedBrand || normalizeText(vehicle.make) === normalizedBrand;
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

function fuzzyScore(query, candidate) {
  const q = normalizeText(query);
  const c = normalizeText(candidate);
  if (!q || !c) return { distance: Infinity, reason: null };

  if (c === q) return { distance: 0, reason: 'exact match' };
  if (c.includes(q)) return { distance: 0, reason: `"${candidate}" contains "${query}"` };
  if (q.includes(c)) return { distance: 0, reason: `"${query}" contains "${candidate}"` };

  const dist = levenshtein(q, c);
  const maxLen = Math.max(q.length, c.length);
  const similarity = 1 - dist / maxLen;

  if (similarity >= 0.5) {
    return { distance: dist, reason: `closest match to "${query}" (${Math.round(similarity * 100)}% similar)` };
  }

  return { distance: Infinity, reason: null };
}

module.exports = { normalizeText, brandMatches, levenshtein, fuzzyScore };
