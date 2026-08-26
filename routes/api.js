'use strict';

const ConvertHandler = require('../controllers/convertHandler.js');

module.exports = function (app) {

  const convertHandler = new ConvertHandler();

  app.get('/api/convert', function (req, res) {

    const input = req.query.input || '';

    const initNum = convertHandler.getNum(input);
    const initUnit = convertHandler.getUnit(input);

    // Both invalid
    if (
      initNum === 'invalid number' &&
      initUnit === 'invalid unit'
    ) {
      return res.json({
        error: 'invalid number and unit'
      });
    }

    // Only number invalid
    if (initNum === 'invalid number') {
      return res.json({
        error: 'invalid number'
      });
    }

    // Only unit invalid
    if (initUnit === 'invalid unit') {
      return res.json({
        error: 'invalid unit'
      });
    }

    const returnUnit = convertHandler.getReturnUnit(initUnit);

    const returnNum =
      Math.round(
        convertHandler.convert(initNum, initUnit) * 100000
      ) / 100000;

    const string = convertHandler.getString(
      initNum,
      initUnit,
      returnNum,
      returnUnit
    );

    res.json({
      initNum: initNum,
      initUnit: initUnit,
      returnNum: returnNum,
      returnUnit: returnUnit,
      string: string
    });
  });
};
