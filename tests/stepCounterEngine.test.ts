import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CadenceGate,
  DEFAULT_METERS_PER_STEP,
  clampNonNegative,
  computeNoiseThresholdMeters,
  computeSegmentCaloriesKcal,
  computeStrideMeters,
  evaluateGpsSegment,
  getPhase10kMilestonesCount,
  getStepBonusXp,
  getWalkingMet,
  parsePhaseNumberMap,
} from '../utils/stepCounterEngine.ts';

const BASE_LAT = 44.5388;
const BASE_LNG = 18.675;

// Helper: ~1 meter north in latitude is ~0.000008993 degrees
const moveNorthMeters = (lat: number, meters: number) => lat + meters * 0.0000089932;

test('rejects poor GPS accuracy (>30m) and non-finite coordinates', () => {
  const resBadAcc = evaluateGpsSegment(null, {
    lat: BASE_LAT,
    lng: BASE_LNG,
    accuracy: 35,
    timestamp: 1000,
  });
  assert.equal(resBadAcc.accepted, false);
  assert.equal(resBadAcc.reason, 'invalid_fix');

  const resNaN = evaluateGpsSegment(null, {
    lat: Number.NaN,
    lng: BASE_LNG,
    accuracy: 8,
    timestamp: 1000,
  });
  assert.equal(resNaN.accepted, false);
  assert.equal(resNaN.reason, 'invalid_fix');
});

test('rejects stationary GPS jitter using adaptive deadband', () => {
  assert.equal(computeNoiseThresholdMeters(5, 5), 2.5); // clamped min 2.5
  assert.equal(computeNoiseThresholdMeters(20, 20), 6.5); // clamped max 6.5

  const prev = { lat: BASE_LAT, lng: BASE_LNG, accuracy: 10, timestamp: 1000 };
  // 2m jitter is below deadband (10+10)*0.22 = 4.4m
  const jitter = {
    lat: moveNorthMeters(BASE_LAT, 2),
    lng: BASE_LNG,
    accuracy: 10,
    timestamp: 5000,
  };
  const res = evaluateGpsSegment(prev, jitter);
  assert.equal(res.accepted, false);
  assert.equal(res.reason, 'below_noise_deadband');
  assert.equal(res.distanceMeters, 0);
});

test('rejects phone shake without spatial displacement and gates rapid peaks', () => {
  const gate = new CadenceGate();
  // Rapid 150ms shakes should never verify walking
  assert.equal(gate.recordPeak(1000), false);
  assert.equal(gate.recordPeak(1150), false);
  assert.equal(gate.recordPeak(1300), false);
  assert.equal(gate.recordPeak(1450), false);
  assert.equal(gate.isWalkingVerified(1500), false);

  // Valid rhythmic walking (~550ms per step, 4 consecutive steps)
  const walkGate = new CadenceGate();
  assert.equal(walkGate.recordPeak(1000), false);
  assert.equal(walkGate.recordPeak(1550), false);
  assert.equal(walkGate.recordPeak(2100), false);
  assert.equal(walkGate.recordPeak(2650), true);
  assert.equal(walkGate.isWalkingVerified(3000), true);

  // Even with GPS displacement, if cadenceVerified === false, segment is rejected
  const prev = { lat: BASE_LAT, lng: BASE_LNG, accuracy: 5, timestamp: 1000 };
  const next = { lat: moveNorthMeters(BASE_LAT, 8), lng: BASE_LNG, accuracy: 5, timestamp: 7000 };
  const res = evaluateGpsSegment(prev, next, { cadenceVerified: false });
  assert.equal(res.accepted, false);
  assert.equal(res.reason, 'cadence_not_verified');
});

test('rejects vehicle speed (>3.2 m/s) and resets carryover', () => {
  const prev = { lat: BASE_LAT, lng: BASE_LNG, accuracy: 5, timestamp: 1000 };
  // 50m in 5 seconds = 10 m/s (36 km/h)
  const fast = {
    lat: moveNorthMeters(BASE_LAT, 50),
    lng: BASE_LNG,
    accuracy: 5,
    timestamp: 6000,
  };
  const res = evaluateGpsSegment(prev, fast);
  assert.equal(res.accepted, false);
  assert.equal(res.reason, 'speed_too_high');
  assert.equal(res.shouldResetCarryover, true);
});

test('handles duplicate timestamps without wiping carryover and resets on >45s gap', () => {
  const prev = { lat: BASE_LAT, lng: BASE_LNG, accuracy: 5, timestamp: 10_000 };
  const dup = { lat: moveNorthMeters(BASE_LAT, 10), lng: BASE_LNG, accuracy: 5, timestamp: 10_000 };
  const resDup = evaluateGpsSegment(prev, dup);
  assert.equal(resDup.accepted, false);
  assert.equal(resDup.reason, 'duplicate_timestamp');
  assert.equal(resDup.shouldResetCarryover, false);

  const stale = { lat: moveNorthMeters(BASE_LAT, 10), lng: BASE_LNG, accuracy: 5, timestamp: 60_000 };
  const resGap = evaluateGpsSegment(prev, stale);
  assert.equal(resGap.accepted, false);
  assert.equal(resGap.reason, 'gap_too_large');
  assert.equal(resGap.shouldResetCarryover, true);
});

test('computes adaptive stride length and sub-step fractional accumulation', () => {
  assert.equal(computeStrideMeters(null), DEFAULT_METERS_PER_STEP);
  assert.ok(Math.abs(computeStrideMeters(180) - 0.747) < 0.001);

  const prev = { lat: BASE_LAT, lng: BASE_LNG, accuracy: 5, timestamp: 0 };
  const next = { lat: moveNorthMeters(BASE_LAT, 10), lng: BASE_LNG, accuracy: 5, timestamp: 8000 };
  const res = evaluateGpsSegment(prev, next, { heightCm: 180, weightKg: 80 });
  assert.equal(res.accepted, true);
  assert.ok(res.distanceMeters >= 9.9 && res.distanceMeters <= 10.1);
  assert.ok(res.caloriesKcal > 0);
});

test('maps walking speed to METs and calculates active calories accurately', () => {
  assert.equal(getWalkingMet(2.5), 2.3);
  assert.equal(getWalkingMet(3.8), 3.0);
  assert.equal(getWalkingMet(5.0), 3.5);
  assert.equal(getWalkingMet(6.0), 4.3);
  assert.equal(getWalkingMet(7.0), 5.0);

  // 1 hour at 5.0 km/h (3.5 MET) for 70 kg = 245 kcal
  const kcal = computeSegmentCaloriesKcal(5.0, 3600, 70);
  assert.ok(Math.abs(kcal - 245) < 0.01);
});

test('clamps corrupted storage hydration values and computes 10k-step XP milestones', () => {
  assert.equal(clampNonNegative(-42), 0);
  assert.equal(clampNonNegative('bad'), 0);
  assert.equal(clampNonNegative('125.5'), 125.5);

  const parsed = parsePhaseNumberMap('{"1":-10,"2":123.7,"3":"oops","4":50}', true);
  assert.deepEqual(parsed, { 1: 0, 2: 123, 3: 0, 4: 50 });

  assert.equal(getPhase10kMilestonesCount({ 1: 9999, 2: 5000, 3: 0, 4: 0 }), 0);
  assert.equal(getPhase10kMilestonesCount({ 1: 10000, 2: 12500, 3: 4000, 4: 0 }), 2);
  assert.equal(getStepBonusXp(2), 200);
});

