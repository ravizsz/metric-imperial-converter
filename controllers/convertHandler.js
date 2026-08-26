function ConvertHandler() {

  this.getNum = function(input) {

    // Find where the unit begins
    let unitIndex = input.search(/[a-zA-Z]/);

    // No number supplied
    if (unitIndex === 0) {
      return 1;
    }

    // No letters at all
    if (unitIndex === -1) {
      return 'invalid number';
    }

    let numString = input.substring(0, unitIndex);

    // More than one slash = invalid number
    if ((numString.match(/\//g) || []).length > 1) {
      return 'invalid number';
    }

    // Fraction
    if (numString.includes('/')) {
      let fraction = numString.split('/');

      if (
        fraction.length !== 2 ||
        fraction[0] === '' ||
        fraction[1] === '' ||
        isNaN(fraction[0]) ||
        isNaN(fraction[1]) ||
        Number(fraction[1]) === 0
      ) {
        return 'invalid number';
      }

      return Number(fraction[0]) / Number(fraction[1]);
    }

    // Normal number / decimal
    let num = Number(numString);

    if (isNaN(num)) {
      return 'invalid number';
    }

    return num;
  };


  this.getUnit = function(input) {

    let unitIndex = input.search(/[a-zA-Z]/);

    if (unitIndex === -1) {
      return 'invalid unit';
    }

    let unit = input.substring(unitIndex).toLowerCase();

    const validUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];

    if (!validUnits.includes(unit)) {
      return 'invalid unit';
    }

    return unit === 'l' ? 'L' : unit;
  };


  this.getReturnUnit = function(initUnit) {

    const units = {
      gal: 'L',
      L: 'gal',
      mi: 'km',
      km: 'mi',
      lbs: 'kg',
      kg: 'lbs'
    };

    return units[initUnit];
  };


  this.spellOutUnit = function(unit) {

    const units = {
      gal: 'gallons',
      L: 'liters',
      mi: 'miles',
      km: 'kilometers',
      lbs: 'pounds',
      kg: 'kilograms'
    };

    return units[unit];
  };


  this.convert = function(initNum, initUnit) {

    const conversions = {
      gal: 3.78541,
      L: 1 / 3.78541,
      mi: 1.60934,
      km: 1 / 1.60934,
      lbs: 0.453592,
      kg: 1 / 0.453592
    };

    return initNum * conversions[initUnit];
  };


  this.getString = function(initNum, initUnit, returnNum, returnUnit) {

    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };

}

module.exports = ConvertHandler;
