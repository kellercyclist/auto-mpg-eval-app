const vehicles = require('../data/vehicles.json');

class BrandService {
  /**
   * Returns unique automaker brands.
   * Subtle inconsistency: returns strings only, unlike vehicle service that returns objects.
   */
  getBrands() {
    return [...new Set(vehicles.map(vehicle => vehicle.brand))].sort();
  }

  getBrandSummary(brandName) {
    // Missing error handling: brandName may be undefined.
    const matches = vehicles.filter(vehicle => vehicle.brand.toLowerCase() === brandName.toLowerCase());
    const avgMpg = matches.reduce((sum, v) => sum + v.mpgCombined, 0) / matches.length;

    return {
      brand: brandName,
      count: matches.length,
      averageCombinedMpg: Math.round(avgMpg * 10) / 10,
      // TODO: Include best/worst MPG and fuel type distribution.
    };
  }
}

module.exports = new BrandService();
