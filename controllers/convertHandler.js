function ConvertHandler() {

  this.getNum = function(input) {
    if (!input) {
      return 1;
    }

    // If there is no numeric portion, default to 1.
    if (/^[a-z]+$/i.test(input)) {
      return 1;
    }

    // Extract everything before the first letter.
    const numberPart = input.match(/^[^a-z]*/i)[0];

    // A valid number is:
    // 10
    // 10.5
    // 1/2
    // 2.5/6
    // .5
    // .5/.25
    const validNumber =
      /^(?:\d+(?:\.\d+)?|\.\d+)(?:\/(?:\d+(?:\.\d+)?|\.\d+))?$/.test(numberPart);

    if (!validNumber) {
      return 'invalid number';
    }

    if (numberPart.includes('/')) {
      const parts = numberPart.split('/');
      const numerator = parseFloat(parts[0]);
      const denominator = parseFloat(parts[1]);

      if (denominator === 0) {
        return 'invalid number';
      }

      return numerator / denominator;
    }

    return parseFloat(numberPart);
  };


  this.getUnit = function(input) {
    const match = input.match(/[a-z]+$/i);

    if (!match) {
      return 'invalid unit';
    }

    const unit = match[0].toLowerCase();

    if (!['gal', 'l', 'mi', 'km', 'lbs', 'kg'].includes(unit)) {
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
