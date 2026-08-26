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

    const numberInvalid = initNum === 'invalid number';
    const unitInvalid = initUnit === 'invalid unit';

    if (numberInvalid && unitInvalid) {
      return res.json({
        error: 'invalid number and unit'
      });
    }

    if (numberInvalid) {
      return res.json({
        error: 'invalid number'
      });
    }

    if (unitInvalid) {
      return res.json({
        error: 'invalid unit'
      });
    }

    const returnUnit = convertHandler.getReturnUnit(initUnit);

    const rawReturnNum = convertHandler.convert(
      initNum,
      initUnit
    );

    const returnNum =
      Math.round(rawReturnNum * 100000) / 100000;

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
