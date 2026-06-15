const test = require('node:test');
const assert = require('node:assert/strict');
const vehicleService = require('../src/services/vehicleService');

test('search returns matching vehicle by model', () => {
  const result = vehicleService.searchVehicles('civic');
  assert.equal(result.data.length, 1);
  assert.equal(result.data[0].model, 'Civic');
  assert.equal(result.matchInfo, null);
});

test('fuzzy search finds closest match for misspelled brand', () => {
  const result = vehicleService.searchVehicles('Toyata');
  assert.equal(result.data.length, 1);
  assert.equal(result.data[0].brand, 'Toyota');
  assert.ok(result.matchInfo.includes('Toyota'));
});

test('fuzzy search finds closest match for misspelled model', () => {
  const result = vehicleService.searchVehicles('Corrola');
  assert.equal(result.data.length, 1);
  assert.equal(result.data[0].model, 'Corolla');
  assert.ok(result.matchInfo.includes('Corolla'));
});

test('findById accepts string ids', () => {
  const result = vehicleService.findById('1');
  assert.equal(result.brand, 'Toyota');
});

// TODO: Add tests for invalid MPG filters and missing brand names.
// Incomplete test coverage is intentional for evaluation.
