import { getDistance } from './geoUtils.ts';

export type QuestPhaseNumber = 1 | 2 | 3 | 4;
export type PhaseNumberMap = Record<QuestPhaseNumber, number>;

export const DEFAULT_METERS_PER_STEP = 0.762;
export const DEFAULT_WEIGHT_KG = 70;
export const MAX_GPS_ACCURACY_METERS = 30;
export const MAX_WALKING_SPEED_MPS = 3.2; // ~11.5 km/h
export const MAX_SAMPLE_GAP_MS = 45_000;

export const CADENCE_MIN_SPM = 65;
export const CADENCE_MAX_SPM = 150;
export const CADENCE_MIN_INTERVAL_MS = 400; // 0.40 s
export const CADENCE_MAX_INTERVAL_MS = 950; // 0.95 s
export const CADENCE_MIN_CONSECUTIVE_STEPS = 4;

export const STEPS_PER_XP_MILESTONE = 10_000;
export const XP_PER_10K_MILESTONE = 100;

export interface StepCounterGeoPosition {
  lat: number;
  lng: number;
  accuracy: number;
  timestamp: number;
  altitude?: number | null;
}

export interface SegmentEvaluationOptions {
  weightKg?: number;
  heightCm?: number | null;
  cadenceVerified?: boolean | null;
}

export interface SegmentEvaluationResult {
  accepted: boolean;
  reason:
    | 'invalid_fix'
    | 'first_fix'
    | 'duplicate_timestamp'
    | 'gap_too_large'
    | 'below_noise_deadband'
    | 'speed_too_high'
    | 'cadence_not_verified'
    | 'accepted';
  distanceMeters: number;
  caloriesKcal: number;
  strideMeters: number;
  speedKmh: number;
  shouldResetCarryover: boolean;
  nextPrevious: StepCounterGeoPosition | null;
}

export function clampNonNegative(val: unknown): number {
  const num = Number(val);
  if (!Number.isFinite(num) || num <= 0) return 0;
  return num;
}

export function createEmptyPhaseMap(): PhaseNumberMap {
  return { 1: 0, 2: 0, 3: 0, 4: 0 };
}

export function parsePhaseNumberMap(raw: string | null, integerOnly = false): PhaseNumberMap {
  if (!raw) return createEmptyPhaseMap();
  try {
    const parsed = JSON.parse(raw);
    const normalize = (v: unknown) => {
      const clamped = clampNonNegative(v);
      return integerOnly ? Math.floor(clamped) : clamped;
    };
    return {
      1: normalize(parsed?.[1]),
      2: normalize(parsed?.[2]),
      3: normalize(parsed?.[3]),
      4: normalize(parsed?.[4]),
    };
  } catch {
    return createEmptyPhaseMap();
  }
}

export function computeNoiseThresholdMeters(prevAccuracy: number, currAccuracy: number): number {
  const raw = (prevAccuracy + currAccuracy) * 0.22;
  return Math.max(2.5, Math.min(6.5, raw));
}

export function computeStrideMeters(heightCm?: number | null, gradeRatio = 0): number {
  const baseStride =
    heightCm && Number.isFinite(heightCm) && heightCm >= 100 && heightCm <= 250
      ? (heightCm / 100) * 0.415
      : DEFAULT_METERS_PER_STEP;

  // Uphill walking slightly shortens stride length (up to ~8% reduction on steep grades)
  const uphillFactor = gradeRatio > 0.02 ? Math.max(0.92, 1 - gradeRatio * 0.5) : 1;
  return baseStride * uphillFactor;
}

export function getWalkingMet(speedKmh: number, gradeRatio = 0): number {
  let baseMet = 2.3;
  if (speedKmh > 6.5) baseMet = 5.0;
  else if (speedKmh >= 5.5) baseMet = 4.3;
  else if (speedKmh >= 4.5) baseMet = 3.5;
  else if (speedKmh >= 3.2) baseMet = 3.0;

  // Add modest metabolic cost for reliable uphill grade (> 2%)
  const gradeBonus = gradeRatio > 0.02 ? Math.min(1.5, gradeRatio * 12) : 0;
  return baseMet + gradeBonus;
}

export function computeSegmentCaloriesKcal(
  speedKmh: number,
  elapsedSeconds: number,
  weightKg = DEFAULT_WEIGHT_KG,
  gradeRatio = 0
): number {
  if (elapsedSeconds <= 0 || !Number.isFinite(elapsedSeconds)) return 0;
  const safeWeight =
    weightKg && Number.isFinite(weightKg) && weightKg >= 20 && weightKg <= 300
      ? weightKg
      : DEFAULT_WEIGHT_KG;
  const met = getWalkingMet(speedKmh, gradeRatio);
  return met * safeWeight * (elapsedSeconds / 3600);
}

export function isValidGpsFix(pos: StepCounterGeoPosition | null): pos is StepCounterGeoPosition {
  if (!pos) return false;
  return (
    Number.isFinite(pos.lat) &&
    Number.isFinite(pos.lng) &&
    Number.isFinite(pos.accuracy) &&
    pos.accuracy > 0 &&
    pos.accuracy <= MAX_GPS_ACCURACY_METERS
  );
}

export function evaluateGpsSegment(
  previous: StepCounterGeoPosition | null,
  nextPos: StepCounterGeoPosition | null,
  options: SegmentEvaluationOptions = {}
): SegmentEvaluationResult {
  const strideMeters = computeStrideMeters(options.heightCm);

  if (!isValidGpsFix(nextPos)) {
    return {
      accepted: false,
      reason: 'invalid_fix',
      distanceMeters: 0,
      caloriesKcal: 0,
      strideMeters,
      speedKmh: 0,
      shouldResetCarryover: false,
      nextPrevious: null,
    };
  }

  const timestamp = Number.isFinite(nextPos.timestamp) ? nextPos.timestamp : Date.now();
  const normalized: StepCounterGeoPosition = { ...nextPos, timestamp };

  if (!previous) {
    return {
      accepted: false,
      reason: 'first_fix',
      distanceMeters: 0,
      caloriesKcal: 0,
      strideMeters,
      speedKmh: 0,
      shouldResetCarryover: false,
      nextPrevious: normalized,
    };
  }

  const elapsedMs = timestamp - previous.timestamp;
  if (elapsedMs === 0) {
    // Handle duplicate timestamps gracefully without wiping fractional step carryover
    return {
      accepted: false,
      reason: 'duplicate_timestamp',
      distanceMeters: 0,
      caloriesKcal: 0,
      strideMeters,
      speedKmh: 0,
      shouldResetCarryover: false,
      nextPrevious: previous,
    };
  }

  if (elapsedMs < 0 || elapsedMs > MAX_SAMPLE_GAP_MS) {
    return {
      accepted: false,
      reason: 'gap_too_large',
      distanceMeters: 0,
      caloriesKcal: 0,
      strideMeters,
      speedKmh: 0,
      shouldResetCarryover: true,
      nextPrevious: normalized,
    };
  }

  const distanceMeters = getDistance(previous.lat, previous.lng, normalized.lat, normalized.lng);
  const noiseThreshold = computeNoiseThresholdMeters(previous.accuracy, normalized.accuracy);

  if (distanceMeters < noiseThreshold) {
    // Stationary GPS jitter: keep previous anchor so slow steady movement can accumulate
    // only once it clears the deadband, or update anchor? Updating anchor prevents slow
    // random walk from never triggering; keeping previous avoids jitter. Keeping previous
    // anchor with no carryover reset is standard for deadband filtering.
    return {
      accepted: false,
      reason: 'below_noise_deadband',
      distanceMeters: 0,
      caloriesKcal: 0,
      strideMeters,
      speedKmh: 0,
      shouldResetCarryover: false,
      nextPrevious: previous,
    };
  }

  const elapsedSeconds = elapsedMs / 1000;
  const speedMps = distanceMeters / elapsedSeconds;
  const speedKmh = speedMps * 3.6;

  if (speedMps > MAX_WALKING_SPEED_MPS) {
    return {
      accepted: false,
      reason: 'speed_too_high',
      distanceMeters: 0,
      caloriesKcal: 0,
      strideMeters,
      speedKmh,
      shouldResetCarryover: true,
      nextPrevious: normalized,
    };
  }

  // If motion cadence sensor is active and explicitly reports non-walking (e.g. stationary shake)
  if (options.cadenceVerified === false) {
    return {
      accepted: false,
      reason: 'cadence_not_verified',
      distanceMeters: 0,
      caloriesKcal: 0,
      strideMeters,
      speedKmh,
      shouldResetCarryover: false,
      nextPrevious: normalized,
    };
  }

  // Optional uphill grade estimation when reliable altitude data is present
  let gradeRatio = 0;
  if (
    typeof previous.altitude === 'number' &&
    typeof normalized.altitude === 'number' &&
    Number.isFinite(previous.altitude) &&
    Number.isFinite(normalized.altitude) &&
    distanceMeters >= 5
  ) {
    const elevDelta = normalized.altitude - previous.altitude;
    if (elevDelta > 0.5 && elevDelta < distanceMeters * 0.4) {
      gradeRatio = elevDelta / distanceMeters;
    }
  }

  const effectiveStride = computeStrideMeters(options.heightCm, gradeRatio);
  const caloriesKcal = computeSegmentCaloriesKcal(
    speedKmh,
    elapsedSeconds,
    options.weightKg ?? DEFAULT_WEIGHT_KG,
    gradeRatio
  );

  return {
    accepted: true,
    reason: 'accepted',
    distanceMeters,
    caloriesKcal,
    strideMeters: effectiveStride,
    speedKmh,
    shouldResetCarryover: false,
    nextPrevious: normalized,
  };
}

/**
 * Cadence gate for DeviceMotion / step-detector peaks.
 * Strictly validates rhythmic human walking (65-150 spm, 0.40s-0.95s intervals, >= 4 consecutive steps).
 * Never increments steps on its own without validated GPS displacement.
 */
export class CadenceGate {
  private lastPeakMs: number | null = null;
  private consecutiveRhythmicSteps = 0;
  private lastVerifiedMs = 0;

  public recordPeak(timestampMs: number): boolean {
    if (this.lastPeakMs === null) {
      this.lastPeakMs = timestampMs;
      this.consecutiveRhythmicSteps = 1;
      return false;
    }

    const delta = timestampMs - this.lastPeakMs;
    if (delta < CADENCE_MIN_INTERVAL_MS) {
      // Too fast (phone shake or double bounce) — ignore or reset if way too fast
      if (delta < 200) {
        this.consecutiveRhythmicSteps = 0;
      }
      return false;
    }

    if (delta > CADENCE_MAX_INTERVAL_MS) {
      // Gap too long — restart streak
      this.lastPeakMs = timestampMs;
      this.consecutiveRhythmicSteps = 1;
      return false;
    }

    this.lastPeakMs = timestampMs;
    this.consecutiveRhythmicSteps += 1;

    if (this.consecutiveRhythmicSteps >= CADENCE_MIN_CONSECUTIVE_STEPS) {
      this.lastVerifiedMs = timestampMs;
      return true;
    }
    return false;
  }

  public isWalkingVerified(nowMs: number, windowMs = 6000): boolean {
    return this.lastVerifiedMs > 0 && nowMs - this.lastVerifiedMs <= windowMs;
  }

  public reset(): void {
    this.lastPeakMs = null;
    this.consecutiveRhythmicSteps = 0;
    this.lastVerifiedMs = 0;
  }
}

export function getStepMilestoneCount(totalSteps: number): number {
  return Math.floor(clampNonNegative(totalSteps) / STEPS_PER_XP_MILESTONE);
}

export function getPhase10kMilestonesCount(stepsByPhase: PhaseNumberMap): number {
  const phases: QuestPhaseNumber[] = [1, 2, 3, 4];
  return phases.reduce(
    (count, phase) => count + (clampNonNegative(stepsByPhase[phase]) >= STEPS_PER_XP_MILESTONE ? 1 : 0),
    0
  );
}

export function getStepBonusXp(milestonesCount: number): number {
  return Math.max(0, Math.floor(milestonesCount)) * XP_PER_10K_MILESTONE;
}
