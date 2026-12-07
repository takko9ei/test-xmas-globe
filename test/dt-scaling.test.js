const assert = require('node:assert/strict');

const stepAt60Hz = (1 / 60) * 60;
const stepAt120Hz = (1 / 120) * 60;
const stepAt30Hz = (1 / 30) * 60;

assert.equal(stepAt60Hz, 1);
assert.equal(stepAt120Hz, 0.5);
assert.equal(stepAt30Hz, 2);

assert.equal(Math.pow(0.95, stepAt60Hz), 0.95);
assert.equal(Math.pow(0.95, stepAt120Hz), Math.sqrt(0.95));
