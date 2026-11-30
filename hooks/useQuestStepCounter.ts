import { useState, useEffect, useRef, useCallback } from 'react';
import { getDistance } from '../utils/geoUtils.ts';

export type QuestPhaseNumber = 1 | 2 | 3 | 4;

export type PhaseStepsMap = Record<QuestPhaseNumber, number>;

const STORAGE_STEPS_KEY = 'tuzla_quest_steps_by_phase';
const STORAGE_ENABLED_KEY = 'tuzla_quest_steps_enabled';

const DEFAULT_PHASE_STEPS: PhaseStepsMap = { 1: 0, 2: 0, 3: 0, 4: 0 };

// Average adult stride length ~0.762m (~1.31 steps per meter)
export const METERS_PER_STEP = 0.762;

interface UseQuestStepCounterOptions {
  currentPhase: QuestPhaseNumber;
  geoPosition: { lat: number; lng: number } | null;
}

export function useQuestStepCounter({ currentPhase, geoPosition }: UseQuestStepCounterOptions) {
  const [isEnabled, setIsEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_ENABLED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [stepsByPhase, setStepsByPhase] = useState<PhaseStepsMap>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_STEPS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          1: Number(parsed[1]) || 0,
          2: Number(parsed[2]) || 0,
          3: Number(parsed[3]) || 0,
          4: Number(parsed[4]) || 0,
        };
      }
    } catch {
      // ignore storage errors
    }
    return { ...DEFAULT_PHASE_STEPS };
  });

  const currentPhaseRef = useRef<QuestPhaseNumber>(currentPhase);
  useEffect(() => {
    currentPhaseRef.current = currentPhase;
  }, [currentPhase]);

  const lastMotionStepAtRef = useRef<number>(0);
  const lastGeoRef = useRef<{ lat: number; lng: number } | null>(null);

  // Persist enabled state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ENABLED_KEY, String(isEnabled));
    } catch {
      // ignore
    }
  }, [isEnabled]);

  // Persist phase steps
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STEPS_KEY, JSON.stringify(stepsByPhase));
    } catch {
      // ignore
    }
  }, [stepsByPhase]);

  const addSteps = useCallback((count: number) => {
    if (count <= 0) return;
    const phase = currentPhaseRef.current;
    setStepsByPhase((prev) => ({
      ...prev,
      [phase]: (prev[phase] || 0) + count,
    }));
  }, []);

  // Accelerometer-based pedometer via DeviceMotionEvent when enabled
  useEffect(() => {
    if (!isEnabled || typeof window === 'undefined' || !('DeviceMotionEvent' in window)) {
      return;
    }

    let lastPeakAt = 0;
    let prevMag = 9.81;
    let wasAbove = false;
    const STEP_THRESHOLD = 11.4; // m/s^2 magnitude peak above gravity
    const STEP_COOLDOWN_MS = 320;

    const handleMotion = (event: DeviceMotionEvent) => {
      const acc = event.accelerationIncludingGravity || event.acceleration;
      if (!acc) return;
      const x = acc.x ?? 0;
      const y = acc.y ?? 0;
      const z = acc.z ?? 0;
      const mag = Math.sqrt(x * x + y * y + z * z);

      // Smooth signal slightly
      const smoothed = prevMag * 0.65 + mag * 0.35;
      prevMag = smoothed;

      const now = Date.now();
      if (smoothed > STEP_THRESHOLD && !wasAbove) {
        if (now - lastPeakAt >= STEP_COOLDOWN_MS) {
          lastPeakAt = now;
          lastMotionStepAtRef.current = now;
          addSteps(1);
        }
        wasAbove = true;
      } else if (smoothed < STEP_THRESHOLD - 0.8) {
        wasAbove = false;
      }
    };

    window.addEventListener('devicemotion', handleMotion);
    return () => {
      window.removeEventListener('devicemotion', handleMotion);
    };
  }, [isEnabled, addSteps]);

  // GPS distance fallback when accelerometer is unavailable or idle
  useEffect(() => {
    if (!isEnabled || !geoPosition) {
      lastGeoRef.current = geoPosition;
      return;
    }

    const prev = lastGeoRef.current;
    lastGeoRef.current = geoPosition;
    if (!prev) return;

    // Skip GPS step estimation if accelerometer already recorded a step in the last 4 seconds
    if (Date.now() - lastMotionStepAtRef.current < 4000) {
      return;
    }

    const distMeters = getDistance(prev.lat, prev.lng, geoPosition.lat, geoPosition.lng);
    // Ignore tiny GPS jitter (< 2m) and unrealistic jumps (> 80m)
    if (distMeters >= 2 && distMeters <= 80) {
      const estimatedSteps = Math.round(distMeters / METERS_PER_STEP);
      if (estimatedSteps > 0) {
        addSteps(estimatedSteps);
      }
    }
  }, [isEnabled, geoPosition, addSteps]);

  const toggleEnabled = useCallback(async () => {
    if (!isEnabled) {
      // Request iOS 13+ DeviceMotion permission on user gesture if required
      try {
        const DME = window.DeviceMotionEvent as any;
        if (DME && typeof DME.requestPermission === 'function') {
          await DME.requestPermission();
        }
      } catch {
        // Fallback to GPS step estimation if motion permission is denied
      }
      lastGeoRef.current = geoPosition;
      setIsEnabled(true);
    } else {
      setIsEnabled(false);
    }
  }, [isEnabled, geoPosition]);

  const resetSteps = useCallback(() => {
    setStepsByPhase({ ...DEFAULT_PHASE_STEPS });
  }, []);

  const totalSteps =
    stepsByPhase[1] + stepsByPhase[2] + stepsByPhase[3] + stepsByPhase[4];

  return {
    isEnabled,
    toggleEnabled,
    stepsByPhase,
    totalSteps,
    resetSteps,
  };
}

