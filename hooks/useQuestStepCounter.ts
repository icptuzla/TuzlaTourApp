import { useState, useEffect, useRef, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { Geolocation } from '@capacitor/geolocation';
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

  const [isHydrated, setIsHydrated] = useState(!isNative);
  const currentPhaseRef = useRef<QuestPhaseNumber>(currentPhase);
  useEffect(() => {
    currentPhaseRef.current = currentPhase;
  }, [currentPhase]);

  const lastMotionStepAtRef = useRef<number>(0);
  const lastGeoRef = useRef<{ lat: number; lng: number } | null>(null);

  // Hydrate from Capacitor Preferences on Android/native, fallback to localStorage on PWA
  useEffect(() => {
    if (!isNative) return;
    let cancelled = false;
    (async () => {
      try {
        const [enabledPref, stepsPref] = await Promise.all([
          Preferences.get({ key: STORAGE_ENABLED_KEY }),
          Preferences.get({ key: STORAGE_STEPS_KEY }),
        ]);
        if (cancelled) return;
        if (enabledPref.value !== null) {
          setIsEnabled(enabledPref.value === 'true');
        }
        if (stepsPref.value !== null) {
          setStepsByPhase(parsePhaseSteps(stepsPref.value));
        }
      } catch {
        // Fallback to initial localStorage values
      } finally {
        if (!cancelled) setIsHydrated(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isNative]);

  // Persist enabled state (Capacitor Preferences on Android + localStorage fallback)
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_ENABLED_KEY, String(isEnabled));
    } catch {
      // ignore
    }
    if (isNative) {
      Preferences.set({ key: STORAGE_ENABLED_KEY, value: String(isEnabled) }).catch(() => {});
    }
  }, [isEnabled, isNative, isHydrated]);

  // Persist phase steps (Capacitor Preferences on Android + localStorage fallback)
  useEffect(() => {
    if (!isHydrated) return;
    const serialized = JSON.stringify(stepsByPhase);
    try {
      localStorage.setItem(STORAGE_STEPS_KEY, serialized);
    } catch {
      // ignore
    }
    if (isNative) {
      Preferences.set({ key: STORAGE_STEPS_KEY, value: serialized }).catch(() => {});
    }
  }, [stepsByPhase, isNative, isHydrated]);

  const addSteps = useCallback((count: number) => {
    if (count <= 0) return;
    const phase = currentPhaseRef.current;
    setStepsByPhase((prev) => ({
      ...prev,
      [phase]: (prev[phase] || 0) + count,
    }));
  }, []);

  const processGeoDelta = useCallback(
    (nextPos: { lat: number; lng: number } | null) => {
      if (!nextPos) return;
      const prev = lastGeoRef.current;
      lastGeoRef.current = nextPos;
      if (!prev) return;

      // Skip GPS step estimation if accelerometer already recorded a step in the last 4 seconds
      if (Date.now() - lastMotionStepAtRef.current < 4000) {
        return;
      }

      const distMeters = getDistance(prev.lat, prev.lng, nextPos.lat, nextPos.lng);
      // Ignore tiny GPS jitter (< 2m) and unrealistic jumps (> 80m)
      if (distMeters >= 2 && distMeters <= 80) {
        const estimatedSteps = Math.round(distMeters / METERS_PER_STEP);
        if (estimatedSteps > 0) {
          addSteps(estimatedSteps);
        }
      }
    },
    [addSteps]
  );

  // Accelerometer-based pedometer via DeviceMotionEvent (works in Android WebView & PWA browsers)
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

  // Native Capacitor Geolocation watcher on Android when enabled
  useEffect(() => {
    if (!isEnabled || !isNative) return;
    let watchId: string | null = null;
    let cancelled = false;

    (async () => {
      try {
        const perm = await Geolocation.checkPermissions();
        if (perm.location !== 'granted') {
          await Geolocation.requestPermissions();
        }
        if (cancelled) return;
        watchId = await Geolocation.watchPosition(
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 3000 },
          (pos) => {
            if (!pos) return;
            processGeoDelta({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          }
        );
      } catch {
        // Fallback to PWA geoPosition stream if Capacitor watch fails
      }
    })();

    return () => {
      cancelled = true;
      if (watchId) {
        Geolocation.clearWatch({ id: watchId }).catch(() => {});
      }
    };
  }, [isEnabled, isNative, processGeoDelta]);

  // PWA browser GPS distance fallback (from useGeolocationWatcher)
  useEffect(() => {
    if (!isEnabled || isNative) {
      if (!isEnabled) lastGeoRef.current = geoPosition;
      return;
    }
    processGeoDelta(geoPosition);
  }, [isEnabled, isNative, geoPosition, processGeoDelta]);

  const toggleEnabled = useCallback(async () => {
    if (!isEnabled) {
      if (isNative) {
        try {
          const perm = await Geolocation.checkPermissions();
          if (perm.location !== 'granted') {
            await Geolocation.requestPermissions();
          }
        } catch {
          // continue even if geolocation permission prompt fails
        }
      } else {
        // Request iOS 13+ DeviceMotion permission on user gesture if required in PWA
        try {
          const DME = window.DeviceMotionEvent as any;
          if (DME && typeof DME.requestPermission === 'function') {
            await DME.requestPermission();
          }
        } catch {
          // Fallback to GPS step estimation if motion permission is denied
        }
      }
      lastGeoRef.current = geoPosition;
      setIsEnabled(true);
    } else {
      setIsEnabled(false);
    }
  }, [isEnabled, isNative, geoPosition]);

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
