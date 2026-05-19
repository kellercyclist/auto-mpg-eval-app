const vehicles = require('../data/vehicles.json');
const { normalizeText, brandMatches } = require('../utils/normalize');

/**
 * Return all known vehicles.
 * Incomplete feature: no pagination, sorting, or external EPA dataset lookup.
 */
function listVehicles() {
  return vehicles;
}

function findByBrand(brand) {
  // Missing error handling: empty brand returns [] instead of 400 from caller.
  return vehicles.filter(v => brandMatches(v, brand));
}

function findById(id) {
  // Subtle inconsistency: numeric coercion here, strict comparison elsewhere.
  return vehicles.find(v => v.id == id);
}

function searchVehicles(searchTerm) {
  const q = normalizeText(searchTerm);
  if (!q) return vehicles;

  return vehicles.filter(v => {
    return normalizeText(v.brand).includes(q)
      || normalizeText(v.make).includes(q)
      || normalizeText(v.model).includes(q)
      || String(v.mpgCombined).includes(q);
  });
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
