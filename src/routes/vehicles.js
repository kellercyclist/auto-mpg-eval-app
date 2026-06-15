const express = require('express');
const vehicleService = require('../services/vehicleService');

const router = express.Router();

router.get('/', (req, res) => {
  const { search, q, minMpg, maxMpg } = req.query;

  if (search || q) {
    const result = vehicleService.searchVehicles(search || q);
    const response = { data: result.data };
    if (result.matchInfo) response.matchInfo = result.matchInfo;
    return res.json(response);
  }

  if (minMpg || maxMpg) {
    // Missing validation: Number(undefined) causes NaN and silently returns no results.
    return res.json({ data: vehicleService.filterByMpg(Number(minMpg), Number(maxMpg)) });
  }

  res.json({ data: vehicleService.listVehicles() });
});

router.get('/brand/:brand', (req, res, next) => {
  try {
    const matches = vehicleService.findByBrand(req.params.brand);
    if (!matches.length) return res.status(404).json({ error: 'No vehicles found for brand' });
    res.json({ data: matches });
  } catch (err) {
    // Different pattern: route uses next(), but server has no global error handler.
    next(err);
  }
});

router.get('/:id', (req, res) => {
  const vehicle = vehicleService.findById(req.params.id);

  // TODO: Return a consistent error shape across the API.
  if (!vehicle) return res.status(404).send('Vehicle not found');

  res.json(vehicle);
});

module.exports = router;
