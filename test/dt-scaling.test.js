const assert = require('node:assert/strict');

const close = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} !~= ${expected}`);

// Import the real module (ESM) instead of re-asserting copied arithmetic,
// so a regression in js/frameStep.js actually fails this test.
(async () => {
  const { computeDt, stepFromDt, dampingForStep, DEFAULT_DT, MAX_DT } =
    await import('../js/frameStep.js');

  // First frame / missing timestamps fall back to 60 Hz.
  assert.equal(computeDt(undefined, 1000), DEFAULT_DT);
  assert.equal(computeDt(1000, undefined), DEFAULT_DT);

  // Normal frames at 60/120/30 Hz.
  close(stepFromDt(computeDt(0, 1000 / 60)), 1);
  close(stepFromDt(computeDt(0, 1000 / 120)), 0.5);
  close(stepFromDt(computeDt(0, 1000 / 30)), 2);

  // Long hitch clamps to MAX_DT; backwards timestamp clamps to 0
  // (previously produced a negative step and damping > 1).
  assert.equal(computeDt(0, 5000), MAX_DT);
  assert.equal(computeDt(1000, 500), 0);

  assert.equal(dampingForStep(1), 0.95);
  assert.equal(dampingForStep(0.5), Math.sqrt(0.95));
  assert.equal(dampingForStep(0), 1);

  console.log('dt-scaling: all assertions passed');
})().catch((err) => { console.error(err); process.exit(1); });
