import { useState, useEffect, useRef, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { getDistance } from '../utils/geoUtils.ts';

export type QuestPhaseNumber = 1 | 2 | 3 | 4;

export type PhaseStepsMap = Record<QuestPhaseNumber, number>;
export type PhaseDistanceMap = Record<QuestPhaseNumber, number>;

const STORAGE_STEPS_KEY = 'tuzla_quest_steps_by_phase';
const STORAGE_ENABLED_KEY = 'tuzla_quest_steps_enabled';
const STORAGE_DISTANCE_KEY = 'tuzla_quest_distance_meters_by_phase';

const DEFAULT_PHASE_STEPS: PhaseStepsMap = { 1: 0, 2: 0, 3: 0, 4: 0 };
const DEFAULT_PHASE_DISTANCE: PhaseDistanceMap = { 1: 0, 2: 0, 3: 0, 4: 0 };

// A simple walking estimate, not a medical-grade pedometer.
export const METERS_PER_STEP = 0.762;
const MAX_GPS_ACCURACY_METERS = 25;
const MAX_WALKING_SPEED_MPS = 3.2;
const MAX_SAMPLE_GAP_MS = 45_000;

interface StepCounterGeoPosition {
  lat: number;
  lng: number;
  accuracy: number;
  timestamp: number;
}

interface UseQuestStepCounterOptions {
  currentPhase: QuestPhaseNumber;
  geoPosition: StepCounterGeoPosition | null;
}

const parsePhaseDistance = (raw: string | null): PhaseDistanceMap => {
  if (!raw) return { ...DEFAULT_PHASE_DISTANCE };
  try {
    const parsed = JSON.parse(raw);
    return {
      1: Math.max(0, Number(parsed[1]) || 0),
      2: Math.max(0, Number(parsed[2]) || 0),
      3: Math.max(0, Number(parsed[3]) || 0),
      4: Math.max(0, Number(parsed[4]) || 0),
    };
  } catch {
    return { ...DEFAULT_PHASE_DISTANCE };
  }
};

const parsePhaseSteps = (raw: string | null): PhaseStepsMap => {
  if (!raw) return { ...DEFAULT_PHASE_STEPS };
  try {
    const parsed = JSON.parse(raw);
    return {
      1: Number(parsed[1]) || 0,
      2: Number(parsed[2]) || 0,
      3: Number(parsed[3]) || 0,
      4: Number(parsed[4]) || 0,
    };
  } catch {
    return { ...DEFAULT_PHASE_STEPS };
  }
};

export function useQuestStepCounter({ currentPhase, geoPosition }: UseQuestStepCounterOptions) {
  const isNative = Capacitor.isNativePlatform();

  const [isEnabled, setIsEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_ENABLED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [stepsByPhase, setStepsByPhase] = useState<PhaseStepsMap>(() => {
    try {
      return parsePhaseSteps(localStorage.getItem(STORAGE_STEPS_KEY));
    } catch {
      return { ...DEFAULT_PHASE_STEPS };
    }
  });

  const [distanceMetersByPhase, setDistanceMetersByPhase] = useState<PhaseDistanceMap>(() => {
    try {
      return parsePhaseDistance(localStorage.getItem(STORAGE_DISTANCE_KEY));
    } catch {
      return { ...DEFAULT_PHASE_DISTANCE };
    }
  });

  const [isHydrated, setIsHydrated] = useState(!isNative);
  const currentPhaseRef = useRef<QuestPhaseNumber>(currentPhase);
  const lastGeoRef = useRef<StepCounterGeoPosition | null>(null);
  const uncountedMetersRef = useRef(0);

  useEffect(() => {
    currentPhaseRef.current = currentPhase;
  }, [currentPhase]);

  // Load native-device values from Capacitor Preferences; PWA uses localStorage.
  useEffect(() => {
    if (!isNative) return;
    let cancelled = false;
    (async () => {
      try {
        const [enabledPref, stepsPref, distancePref] = await Promise.all([
          Preferences.get({ key: STORAGE_ENABLED_KEY }),
          Preferences.get({ key: STORAGE_STEPS_KEY }),
          Preferences.get({ key: STORAGE_DISTANCE_KEY }),
        ]);
        if (cancelled) return;
        if (enabledPref.value !== null) {
          setIsEnabled(enabledPref.value === 'true');
        }
        if (stepsPref.value !== null) {
          setStepsByPhase(parsePhaseSteps(stepsPref.value));
        }
        if (distancePref.value !== null) {
          setDistanceMetersByPhase(parsePhaseDistance(distancePref.value));
        }
      } catch {
        // Keep the localStorage fallback values.
      } finally {
        if (!cancelled) setIsHydrated(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isNative]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_ENABLED_KEY, String(isEnabled));
    } catch {
      // Storage may be unavailable in a restricted browser.
    }
    if (isNative) {
      Preferences.set({ key: STORAGE_ENABLED_KEY, value: String(isEnabled) }).catch(() => {});
    }
  }, [isEnabled, isNative, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    const serialized = JSON.stringify(stepsByPhase);
    try {
      localStorage.setItem(STORAGE_STEPS_KEY, serialized);
    } catch {
      // Storage may be unavailable in a restricted browser.
    }
    if (isNative) {
      Preferences.set({ key: STORAGE_STEPS_KEY, value: serialized }).catch(() => {});
    }
  }, [stepsByPhase, isNative, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    const serialized = JSON.stringify(distanceMetersByPhase);
    try {
      localStorage.setItem(STORAGE_DISTANCE_KEY, serialized);
    } catch {
      // Storage may be unavailable in a restricted browser.
    }
    if (isNative) {
      Preferences.set({ key: STORAGE_DISTANCE_KEY, value: serialized }).catch(() => {});
    }
  }, [distanceMetersByPhase, isNative, isHydrated]);

  const addSteps = useCallback((count: number) => {
    if (count <= 0) return;
    const phase = currentPhaseRef.current;
    setStepsByPhase((prev) => ({
      ...prev,
      [phase]: (prev[phase] || 0) + count,
    }));
  }, []);

  const processGeoDelta = useCallback((nextPos: StepCounterGeoPosition | null) => {
    if (!nextPos) {
      lastGeoRef.current = null;
      return;
    }

    const timestamp = Number.isFinite(nextPos.timestamp) ? nextPos.timestamp : Date.now();
    const normalizedPosition = { ...nextPos, timestamp };

    // Poor GPS fixes are common indoors and can create large false jumps.
    if (
      !Number.isFinite(nextPos.lat) ||
      !Number.isFinite(nextPos.lng) ||
      !Number.isFinite(nextPos.accuracy) ||
      nextPos.accuracy <= 0 ||
      nextPos.accuracy > MAX_GPS_ACCURACY_METERS
    ) {
      lastGeoRef.current = null;
      return;
    }

    const previous = lastGeoRef.current;
    lastGeoRef.current = normalizedPosition;
    if (!previous) return;

    const elapsedMs = timestamp - previous.timestamp;
    if (elapsedMs <= 0 || elapsedMs > MAX_SAMPLE_GAP_MS) {
      uncountedMetersRef.current = 0;
      return;
    }

    const distanceMeters = getDistance(
      previous.lat,
      previous.lng,
      normalizedPosition.lat,
      normalizedPosition.lng
    );

    const speedMps = distanceMeters / (elapsedMs / 1000);

    // Ignore GPS drift and movement too fast to be ordinary walking.
    const noiseThreshold = Math.max(
      2.5,
      Math.min(6, (previous.accuracy + normalizedPosition.accuracy) * 0.2)
    );

    if (distanceMeters < noiseThreshold) return;
    if (speedMps > MAX_WALKING_SPEED_MPS) {
      uncountedMetersRef.current = 0;
      return;
    }

    // Keep accepted walking distance separate from rounded step estimates.
    const phase = currentPhaseRef.current;
    setDistanceMetersByPhase((prev) => ({
      ...prev,
      [phase]: (prev[phase] || 0) + distanceMeters,
    }));

    // Carry fractional distance between GPS updates to avoid rounding every
    // small segment up or down independently.
    uncountedMetersRef.current += distanceMeters;
    const estimatedSteps = Math.floor(uncountedMetersRef.current / METERS_PER_STEP);
    if (estimatedSteps > 0) {
      uncountedMetersRef.current -= estimatedSteps * METERS_PER_STEP;
      addSteps(estimatedSteps);
    }
  }, [addSteps]);

  // Use the same shared GPS stream as the quest map. No second GPS watcher and
  // no accelerometer listener are needed for this lightweight estimate.
  useEffect(() => {
    if (!isEnabled) {
      lastGeoRef.current = geoPosition;
      uncountedMetersRef.current = 0;
      return;
    }
    processGeoDelta(geoPosition);
  }, [isEnabled, geoPosition, processGeoDelta]);

  const toggleEnabled = useCallback(() => {
    if (isEnabled) {
      setIsEnabled(false);
      lastGeoRef.current = geoPosition;
      uncountedMetersRef.current = 0;
      return;
    }

    // MapQuestView already owns the shared GPS watcher and requests location
    // permission. Start from its latest fix so old movement is never counted.
    lastGeoRef.current = geoPosition;
    uncountedMetersRef.current = 0;
    setIsEnabled(true);
  }, [isEnabled, geoPosition]);

  const resetSteps = useCallback(() => {
    setStepsByPhase({ ...DEFAULT_PHASE_STEPS });
    setDistanceMetersByPhase({ ...DEFAULT_PHASE_DISTANCE });
    uncountedMetersRef.current = 0;
    lastGeoRef.current = geoPosition;
  }, [geoPosition]);

  const totalSteps =
    stepsByPhase[1] + stepsByPhase[2] + stepsByPhase[3] + stepsByPhase[4];

  return {
    isEnabled,
    toggleEnabled,
    stepsByPhase,
    totalSteps,
    distanceMetersByPhase,
    totalDistanceMeters: Object.values(distanceMetersByPhase).reduce((sum, meters) => sum + meters, 0),
    resetSteps,
  };
}
