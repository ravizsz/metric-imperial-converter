function ConvertHandler() {

  this.getNum = function(input) {
    if (!input) {
      return 1;
    }

    const firstLetter = input.search(/[a-zA-Z]/);

    if (firstLetter === 0) {
      return 1;
    }

    if (firstLetter === -1) {
      return 'invalid number';
    }

    const numberPart = input.substring(0, firstLetter);

    // More than one slash is invalid
    if ((numberPart.match(/\//g) || []).length > 1) {
      return 'invalid number';
    }

    // Fraction or decimal/fraction
    if (numberPart.includes('/')) {
      const parts = numberPart.split('/');

      if (
        parts.length !== 2 ||
        parts[0] === '' ||
        parts[1] === '' ||
        isNaN(parts[0]) ||
        isNaN(parts[1]) ||
        Number(parts[1]) === 0
      ) {
        return 'invalid number';
      }

      return Number(parts[0]) / Number(parts[1]);
    }

    const number = Number(numberPart);

    if (isNaN(number)) {
      return 'invalid number';
    }

    return number;
  };


  this.getUnit = function(input) {
    if (!input) {
      return 'invalid unit';
    }

    const firstLetter = input.search(/[a-zA-Z]/);

    if (firstLetter === -1) {
      return 'invalid unit';
    }

    const unit = input.substring(firstLetter).toLowerCase();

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
