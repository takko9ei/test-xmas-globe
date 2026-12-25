// Pure frame-timing helpers shared by main.js and SnowSystem.
// Kept dependency-free so test/dt-scaling.test.js can import the real
// code instead of re-asserting copied arithmetic.

export const DEFAULT_DT = 1 / 60;
export const MAX_DT = 0.05;

// Seconds between two requestAnimationFrame timestamps (ms).
// First frame / missing timestamps fall back to DEFAULT_DT; the result
// is clamped to [0, MAX_DT] so a tab-switch hitch (or a backwards
// timestamp) cannot teleport or reverse the snow.
export function computeDt(previousMs, nowMs) {
  if (!Number.isFinite(previousMs) || !Number.isFinite(nowMs)) return DEFAULT_DT;
  return Math.min(Math.max((nowMs - previousMs) * 0.001, 0), MAX_DT);
}

// Snow motion was authored per-frame at 60 Hz; step scales it to dt.
export function stepFromDt(dt) {
  return dt * 60;
}

export function dampingForStep(step) {
  return Math.pow(0.95, step);
}
