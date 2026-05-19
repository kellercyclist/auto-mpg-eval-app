const test = require('node:test');
const assert = require('node:assert/strict');
const vehicleService = require('../src/services/vehicleService');

test('search returns matching vehicle by model', () => {
  const results = vehicleService.searchVehicles('civic');
  assert.equal(results.length, 1);
  assert.equal(results[0].model, 'Civic');
});

test('findById accepts string ids', () => {
  const result = vehicleService.findById('1');
  assert.equal(result.brand, 'Toyota');
});

// TODO: Add tests for invalid MPG filters and missing brand names.
// Incomplete test coverage is intentional for evaluation.
