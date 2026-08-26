'use strict';

const assert = require('assert');
const ConvertHandler = require('../controllers/convertHandler.js');

suite('Unit Tests', function () {
  const convertHandler = new ConvertHandler();

  test('convertHandler should correctly read a whole number input.', function () {
    assert.strictEqual(convertHandler.getNum('10L'), 10);
  });

  test('convertHandler should correctly read a decimal number input.', function () {
    assert.strictEqual(convertHandler.getNum('10.5L'), 10.5);
  });

  test('convertHandler should correctly read a fractional input.', function () {
    assert.strictEqual(convertHandler.getNum('1/2L'), 0.5);
  });

  test('convertHandler should correctly read a fractional input with a decimal.', function () {
    assert.strictEqual(convertHandler.getNum('2.5/2L'), 1.25);
  });

  test('convertHandler should correctly return an error on a double-fraction.', function () {
    assert.strictEqual(convertHandler.getNum('3/2/3L'), 'invalid number');
  });

  test('convertHandler should correctly default to a numerical input of 1 when no numerical input is provided.', function () {
    assert.strictEqual(convertHandler.getNum('kg'), 1);
  });

  test('convertHandler should correctly read each valid input unit.', function () {
    assert.strictEqual(convertHandler.getUnit('gal'), 'gal');
    assert.strictEqual(convertHandler.getUnit('L'), 'L');
    assert.strictEqual(convertHandler.getUnit('mi'), 'mi');
    assert.strictEqual(convertHandler.getUnit('km'), 'km');
    assert.strictEqual(convertHandler.getUnit('lbs'), 'lbs');
    assert.strictEqual(convertHandler.getUnit('kg'), 'kg');
  });

  test('convertHandler should correctly return an error for an invalid input unit.', function () {
    assert.strictEqual(convertHandler.getUnit('g'), 'invalid unit');
  });

  test('convertHandler should correctly return the return unit.', function () {
    assert.strictEqual(convertHandler.getReturnUnit('gal'), 'L');
    assert.strictEqual(convertHandler.getReturnUnit('L'), 'gal');
    assert.strictEqual(convertHandler.getReturnUnit('mi'), 'km');
    assert.strictEqual(convertHandler.getReturnUnit('km'), 'mi');
    assert.strictEqual(convertHandler.getReturnUnit('lbs'), 'kg');
    assert.strictEqual(convertHandler.getReturnUnit('kg'), 'lbs');
  });

  test('convertHandler should correctly return the spelled-out string unit.', function () {
    assert.strictEqual(convertHandler.spellOutUnit('gal'), 'gallons');
    assert.strictEqual(convertHandler.spellOutUnit('L'), 'liters');
    assert.strictEqual(convertHandler.spellOutUnit('mi'), 'miles');
    assert.strictEqual(convertHandler.spellOutUnit('km'), 'kilometers');
    assert.strictEqual(convertHandler.spellOutUnit('lbs'), 'pounds');
    assert.strictEqual(convertHandler.spellOutUnit('kg'), 'kilograms');
  });

  test('convertHandler should correctly convert gal to L.', function () {
    assert.strictEqual(convertHandler.convert(1, 'gal'), 3.78541);
  });

  test('convertHandler should correctly convert L to gal.', function () {
    assert.strictEqual(
      Math.round(convertHandler.convert(1, 'L') * 100000) / 100000,
      0.26417
    );
  });

  test('convertHandler should correctly convert mi to km.', function () {
    assert.strictEqual(convertHandler.convert(1, 'mi'), 1.60934);
  });

  test('convertHandler should correctly convert km to mi.', function () {
    assert.strictEqual(
      Math.round(convertHandler.convert(1, 'km') * 100000) / 100000,
      0.62137
    );
  });

  test('convertHandler should correctly convert lbs to kg.', function () {
    assert.strictEqual(convertHandler.convert(1, 'lbs'), 0.453592);
  });

  test('convertHandler should correctly convert kg to lbs.', function () {
    assert.strictEqual(
      Math.round(convertHandler.convert(1, 'kg') * 100000) / 100000,
      2.20462
    );
  });
});
