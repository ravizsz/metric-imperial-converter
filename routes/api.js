'use strict';

const ConvertHandler = require('../controllers/convertHandler.js');

module.exports = function (app) {

  const convertHandler = new ConvertHandler();

  app.get('/api/convert', function (req, res) {

    const input = req.query.input;

    if (!input) {
      return res.json({
        error: 'invalid number and unit'
      });
    }

    const initNum = convertHandler.getNum(input);
    const initUnit = convertHandler.getUnit(input);

    if (
      initNum === 'invalid number' &&
      initUnit === 'invalid unit'
    ) {
      return res.json({
        error: 'invalid number and unit'
      });
    }

    if (initNum === 'invalid number') {
      return res.json({
        error: 'invalid number'
      });
    }

    if (initUnit === 'invalid unit') {
      return res.json({
        error: 'invalid unit'
      });
    }

    const returnUnit = convertHandler.getReturnUnit(initUnit);

    const returnNum = Math.round(
      convertHandler.convert(initNum, initUnit) * 100000
    ) / 100000;

    const string = convertHandler.getString(
      initNum,
      initUnit,
      returnNum,
      returnUnit
    );

    res.json({
      initNum,
      initUnit,
      returnNum,
      returnUnit,
      string
    });
  });
};
