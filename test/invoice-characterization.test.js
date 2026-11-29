var assert = require('node:assert/strict');
var test = require('node:test');

var invoice = require('../lib/invoice');
var pricing = require('../lib/pricing');

test('invoice uses the billed HSN GST rate and total for an order line', function () {
  var items = [{
    id: 1,
    sku: 'GRN-001',
    name: 'Indrayani Basmati Rice 5kg',
    hsn: '1006',
    price: 640,
    qty: 1
  }];
  var billed = pricing.computeTotals(items, '');
  var rendered = invoice.computeInvoiceFigures({ items: items, coupon: '', total: billed.total });

  assert.equal(billed.tax, 32);
  assert.equal(billed.cgst, 16);
  assert.equal(billed.sgst, 16);
  assert.equal(billed.total, 672);
  assert.equal(rendered.rows[0].gstPercent, 5);
  assert.equal(rendered.tax, billed.tax);
  assert.equal(rendered.cgst, billed.cgst);
  assert.equal(rendered.sgst, billed.sgst);
  assert.equal(rendered.total, billed.total);
});

test('invoice uses the billed capped coupon discount and GST breakdown', function () {
  var items = [{
    id: 5,
    sku: 'OIL-002',
    name: 'Cold-Pressed Groundnut Oil 5L',
    hsn: '1508',
    price: 1120,
    qty: 2
  }];
  var billed = pricing.computeTotals(items, 'SAVE10');
  var rendered = invoice.computeInvoiceFigures({ items: items, coupon: 'SAVE10', total: billed.total });

  assert.equal(billed.discount, 150);
  assert.equal(billed.tax, 104.5);
  assert.equal(billed.cgst, 52.25);
  assert.equal(billed.sgst, 52.25);
  assert.equal(billed.total, 2194.5);
  assert.equal(rendered.discount, billed.discount);
  assert.equal(rendered.tax, billed.tax);
  assert.equal(rendered.cgst, billed.cgst);
  assert.equal(rendered.sgst, billed.sgst);
  assert.equal(rendered.total, billed.total);
});
