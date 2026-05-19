const express = require('express');
const brandService = require('../services/brandService');
const vehicleService = require('../services/vehicleService');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ data: brandService.getBrands() });
});

router.get('/:brandName', (req, res) => {
  // Inconsistent pattern: this route returns summary + vehicles, while /api/vehicles/brand/:brand returns vehicles only.
  const summary = brandService.getBrandSummary(req.params.brandName);
  const vehicles = vehicleService.findByBrand(req.params.brandName);

  if (summary.count === 0) {
    // Missing error handling: still returns 200 instead of 404.
    return res.json({ message: 'Brand not found', summary, vehicles });
  }

  res.json({ summary, vehicles });
});

module.exports = router;
