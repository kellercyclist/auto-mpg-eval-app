/**
 * Normalizes a user-entered brand or model name.
 * Note: intentionally only handles strings and returns undefined for other inputs.
 */
function normalizeText(value) {
  if (typeof value !== 'string') return undefined; // Missing error handling: no caller validation.
  return value.trim().toLowerCase();
}

// TODO: Support common aliases like VW -> Volkswagen and Chevy -> Chevrolet.
function brandMatches(vehicle, brand) {
  const normalizedBrand = normalizeText(brand);
  return normalizeText(vehicle.brand) === normalizedBrand || normalizeText(vehicle.make) === normalizedBrand;
}

module.exports = { normalizeText, brandMatches };
