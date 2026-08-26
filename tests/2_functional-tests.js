'use strict';

const assert = require('assert');
const server = require('../server');
const chai = require('chai');
const chaiHttp = require('chai-http');

chai.use(chaiHttp);

suite('Functional Tests', function () {

  test('Convert a valid input such as 10L.', function (done) {
    chai.request(server)
      .get('/api/convert')
      .query({ input: '10L' })
      .end(function (err, res) {
        assert.strictEqual(res.status, 200);
        assert.strictEqual(res.body.initNum, 10);
        assert.strictEqual(res.body.initUnit, 'L');
        assert.strictEqual(res.body.returnNum, 2.64172);
        assert.strictEqual(res.body.returnUnit, 'gal');
        done();
      });
  });

  test('Convert an invalid input such as 32g.', function (done) {
    chai.request(server)
      .get('/api/convert')
      .query({ input: '32g' })
      .end(function (err, res) {
        assert.strictEqual(res.body.error, 'invalid unit');
        done();
      });
  });

  test('Convert an invalid number such as 3/7.2/4kg.', function (done) {
    chai.request(server)
      .get('/api/convert')
      .query({ input: '3/7.2/4kg' })
      .end(function (err, res) {
        assert.strictEqual(res.body.error, 'invalid number');
        done();
      });
  });

  test('Convert an invalid number AND unit.', function (done) {
    chai.request(server)
      .get('/api/convert')
      .query({ input: '3/7.2/4kilomegagram' })
      .end(function (err, res) {
        assert.strictEqual(
          res.body.error,
          'invalid number and unit'
        );
        done();
      });
  });

  test('Convert with no number such as kg.', function (done) {
    chai.request(server)
      .get('/api/convert')
      .query({ input: 'kg' })
      .end(function (err, res) {
        assert.strictEqual(res.body.initNum, 1);
        assert.strictEqual(res.body.initUnit, 'kg');
        assert.strictEqual(res.body.returnNum, 2.20462);
        assert.strictEqual(res.body.returnUnit, 'lbs');
        done();
      });
  });

});
