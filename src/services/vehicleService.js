const vehicles = require('../data/vehicles.json');
const { normalizeText, brandMatches, fuzzyScore } = require('../utils/normalize');

function listVehicles() {
  return vehicles;
}

function findByBrand(brand) {
  return vehicles.filter(v => brandMatches(v, brand));
}

function findById(id) {
  return vehicles.find(v => v.id == id);
}

function searchVehicles(searchTerm) {
  const q = normalizeText(searchTerm);
  if (!q) return { data: vehicles, matchInfo: null };

  const exactMatches = vehicles.filter(v => {
    return normalizeText(v.brand).includes(q)
      || normalizeText(v.make).includes(q)
      || normalizeText(v.model).includes(q)
      || String(v.mpgCombined).includes(q);
  });

  if (exactMatches.length > 0) {
    return { data: exactMatches, matchInfo: null };
  }

  const fields = ['brand', 'make', 'model'];
  let bestMatch = null;

  for (const v of vehicles) {
    for (const field of fields) {
      const { distance, reason } = fuzzyScore(searchTerm, v[field]);
      if (reason && (bestMatch === null || distance < bestMatch.distance)) {
        bestMatch = { vehicle: v, distance, reason, field, value: v[field] };
      }
    }
  }

  if (bestMatch) {
    const matchedVehicles = vehicles.filter(v => {
      return normalizeText(v[bestMatch.field]) === normalizeText(bestMatch.value);
    });
    return {
      data: matchedVehicles,
      matchInfo: `No exact results for "${searchTerm}". Showing results for "${bestMatch.value}" — ${bestMatch.reason}.`
    };
  }

  return { data: [], matchInfo: `No results found for "${searchTerm}".` };
}

function filterByMpg(min, max) {
  // TODO: Validate min/max and decide whether MPGe should be included with MPG.
  return vehicles.filter(v => v.mpgCombined >= min && v.mpgCombined <= max);
}

module.exports = {
  listVehicles,
  findByBrand,
  findById,
  searchVehicles,
  filterByMpg
};
