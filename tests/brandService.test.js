const test = require('node:test');
const assert = require('node:assert/strict');
const brandService = require('../src/services/brandService');

test('getBrands returns known brands', () => {
  const brands = brandService.getBrands();
  assert.ok(brands.includes('Toyota'));
  assert.ok(brands.includes('Chevrolet'));
});

// Subtle gap: no test for unknown brands, which currently produces NaN average MPG.
