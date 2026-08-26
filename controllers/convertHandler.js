function ConvertHandler() {

  this.getNum = function(input) {
    const num = input.match(/^[\d.\/]+/);

    if (!num) {
      return 1;
    }

    const value = num[0];

    if ((value.match(/\//g) || []).length > 1) {
      return 'invalid number';
    }

    if (value.includes('/')) {
      const parts = value.split('/');
      const numerator = parseFloat(parts[0]);
      const denominator = parseFloat(parts[1]);

      if (
        isNaN(numerator) ||
        isNaN(denominator) ||
        denominator === 0
      ) {
        return 'invalid number';
      }

      return numerator / denominator;
    }

    const result = parseFloat(value);

    return isNaN(result) ? 'invalid number' : result;
  };

  this.getUnit = function(input) {
    const match = input.match(/[a-zA-Z]+$/);

    if (!match) {
      return 'invalid unit';
    }

    const unit = match[0].toLowerCase();

    if (['gal', 'l', 'mi', 'km', 'lbs', 'kg'].includes(unit)) {
      return unit === 'l' ? 'L' : unit;
    }

    return 'invalid unit';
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

  this.getString = function(
    initNum,
    initUnit,
    returnNum,
    returnUnit
  ) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };
}

module.exports = ConvertHandler;
