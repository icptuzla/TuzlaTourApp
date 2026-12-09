import { useState, useEffect, useRef, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { supabase } from '../lib/supabaseClient.ts';
import { ensurePlayerSession } from '../lib/playerSession.ts';
import {
  CadenceGate,
  DEFAULT_METERS_PER_STEP,
  DEFAULT_WEIGHT_KG,
  PhaseNumberMap,
  QuestPhaseNumber,
  StepCounterGeoPosition,
  clampNonNegative,
  createEmptyPhaseMap,
  evaluateGpsSegment,
  getPhase10kMilestonesCount,
  getStepBonusXp,
  parsePhaseNumberMap,
} from '../utils/stepCounterEngine.ts';

export type { QuestPhaseNumber };
export type PhaseStepsMap = PhaseNumberMap;
export type PhaseDistanceMap = PhaseNumberMap;
export type PhaseCaloriesMap = PhaseNumberMap;

export const METERS_PER_STEP = DEFAULT_METERS_PER_STEP;

export const STORAGE_STEPS_KEY = 'tuzla_quest_steps_by_phase';
export const STORAGE_ENABLED_KEY = 'tuzla_quest_steps_enabled';
export const STORAGE_DISTANCE_KEY = 'tuzla_quest_distance_meters_by_phase';
export const STORAGE_CALORIES_KEY = 'tuzla_quest_calories_by_phase';
export const STORAGE_WEIGHT_KEY = 'tuzla_quest_user_weight_kg';
export const STORAGE_HEIGHT_KEY = 'tuzla_quest_user_height_cm';
export const STORAGE_10K_MILESTONES_KEY = 'tuzla_quest_10k_milestones_claimed';
export const STORAGE_STEP_BONUS_XP_KEY = 'tuzla_quest_step_bonus_xp';

interface UseQuestStepCounterOptions {
  currentPhase: QuestPhaseNumber;
  geoPosition: StepCounterGeoPosition | null;
}

const parseWeightKg = (raw: string | null): number => {
  const num = clampNonNegative(raw);
  return num >= 20 && num <= 300 ? num : DEFAULT_WEIGHT_KG;
};

const parseHeightCm = (raw: string | null): number | null => {
  const num = clampNonNegative(raw);
  return num >= 100 && num <= 250 ? num : null;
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
      return parsePhaseNumberMap(localStorage.getItem(STORAGE_STEPS_KEY), true);
    } catch {
      return createEmptyPhaseMap();
    }
  });

  const [distanceMetersByPhase, setDistanceMetersByPhase] = useState<PhaseDistanceMap>(() => {
    try {
      return parsePhaseNumberMap(localStorage.getItem(STORAGE_DISTANCE_KEY), false);
    } catch {
      return createEmptyPhaseMap();
    }
  });

  const [caloriesByPhase, setCaloriesByPhase] = useState<PhaseCaloriesMap>(() => {
    try {
      return parsePhaseNumberMap(localStorage.getItem(STORAGE_CALORIES_KEY), false);
    } catch {
      return createEmptyPhaseMap();
    }
  });

  const [weightKg, setWeightKgState] = useState<number>(() => {
    try {
      return parseWeightKg(localStorage.getItem(STORAGE_WEIGHT_KEY));
    } catch {
      return DEFAULT_WEIGHT_KG;
    }
  });

  const [heightCm, setHeightCmState] = useState<number | null>(() => {
    try {
      return parseHeightCm(localStorage.getItem(STORAGE_HEIGHT_KEY));
    } catch {
      return null;
    }
  });

  const [claimed10kMilestones, setClaimed10kMilestones] = useState<number>(() => {
    try {
      return Math.floor(clampNonNegative(localStorage.getItem(STORAGE_10K_MILESTONES_KEY)));
    } catch {
      return 0;
    }
  });

  const [isHydrated, setIsHydrated] = useState(!isNative);
  const currentPhaseRef = useRef<QuestPhaseNumber>(currentPhase);
  const lastGeoRef = useRef<StepCounterGeoPosition | null>(null);
  const uncountedMetersRef = useRef(0);
  const cadenceGateRef = useRef(new CadenceGate());
  const motionEventsActiveRef = useRef(false);

  // Reset fractional meter carryover when switching quest phases
  useEffect(() => {
    if (currentPhaseRef.current !== currentPhase) {
      uncountedMetersRef.current = 0;
      cadenceGateRef.current.reset();
    }
    currentPhaseRef.current = currentPhase;
  }, [currentPhase]);

  // Load native-device values from Capacitor Preferences; PWA uses localStorage.
  useEffect(() => {
    if (!isNative) return;
    let cancelled = false;
    (async () => {
      try {
        const [
          enabledPref,
          stepsPref,
          distancePref,
          caloriesPref,
          weightPref,
          heightPref,
          milestonesPref,
        ] = await Promise.all([
          Preferences.get({ key: STORAGE_ENABLED_KEY }),
          Preferences.get({ key: STORAGE_STEPS_KEY }),
          Preferences.get({ key: STORAGE_DISTANCE_KEY }),
          Preferences.get({ key: STORAGE_CALORIES_KEY }),
          Preferences.get({ key: STORAGE_WEIGHT_KEY }),
          Preferences.get({ key: STORAGE_HEIGHT_KEY }),
          Preferences.get({ key: STORAGE_10K_MILESTONES_KEY }),
        ]);
        if (cancelled) return;
        if (enabledPref.value !== null) setIsEnabled(enabledPref.value === 'true');
        if (stepsPref.value !== null) setStepsByPhase(parsePhaseNumberMap(stepsPref.value, true));
        if (distancePref.value !== null) setDistanceMetersByPhase(parsePhaseNumberMap(distancePref.value, false));
        if (caloriesPref.value !== null) setCaloriesByPhase(parsePhaseNumberMap(caloriesPref.value, false));
        if (weightPref.value !== null) setWeightKgState(parseWeightKg(weightPref.value));
        if (heightPref.value !== null) setHeightCmState(parseHeightCm(heightPref.value));
        if (milestonesPref.value !== null) {
          setClaimed10kMilestones(Math.floor(clampNonNegative(milestonesPref.value)));
        }
      } catch {
        // Keep localStorage fallback values.
      } finally {
        if (!cancelled) setIsHydrated(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isNative]);

  const persistValue = useCallback(
    (key: string, value: string) => {
      if (!isHydrated) return;
      try {
        localStorage.setItem(key, value);
      } catch {
        // Storage may be unavailable in restricted browsers.
      }
      if (isNative) {
        Preferences.set({ key, value }).catch(() => {});
      }
    },
    [isHydrated, isNative]
  );

  useEffect(() => persistValue(STORAGE_ENABLED_KEY, String(isEnabled)), [isEnabled, persistValue]);
  useEffect(() => {
    persistValue(STORAGE_STEPS_KEY, JSON.stringify(stepsByPhase));
    if (isHydrated && typeof window !== 'undefined') {
      window.dispatchEvent(new Event('tuzla-steps-updated'));
    }
  }, [stepsByPhase, isHydrated, persistValue]);
  useEffect(
    () => persistValue(STORAGE_DISTANCE_KEY, JSON.stringify(distanceMetersByPhase)),
    [distanceMetersByPhase, persistValue]
  );
  useEffect(
    () => persistValue(STORAGE_CALORIES_KEY, JSON.stringify(caloriesByPhase)),
    [caloriesByPhase, persistValue]
  );
  useEffect(() => persistValue(STORAGE_WEIGHT_KEY, String(weightKg)), [weightKg, persistValue]);
  useEffect(
    () => persistValue(STORAGE_HEIGHT_KEY, heightCm !== null ? String(heightCm) : ''),
    [heightCm, persistValue]
  );

  // Sync 10,000-step-per-phase XP milestones (+100 XP per phase reaching 10,000 steps)
  const totalSteps = stepsByPhase[1] + stepsByPhase[2] + stepsByPhase[3] + stepsByPhase[4];
  useEffect(() => {
    if (!isHydrated) return;
    const earnedMilestones = getPhase10kMilestonesCount(stepsByPhase);
    if (earnedMilestones > claimed10kMilestones) {
      setClaimed10kMilestones(earnedMilestones);
      const bonusXp = getStepBonusXp(earnedMilestones);
      persistValue(STORAGE_10K_MILESTONES_KEY, String(earnedMilestones));
      persistValue(STORAGE_STEP_BONUS_XP_KEY, String(bonusXp));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('tuzla-step-xp-updated'));
      }
    }
  }, [stepsByPhase, claimed10kMilestones, isHydrated, persistValue]);

  // Lightweight DeviceMotion cadence gate (strictly a confirmation gate; never increments alone)
  useEffect(() => {
    if (!isEnabled || typeof window === 'undefined' || !('DeviceMotionEvent' in window)) {
      motionEventsActiveRef.current = false;
      cadenceGateRef.current.reset();
      return;
    }

    let lastSamplePeak = 0;
    const handleMotion = (event: DeviceMotionEvent) => {
      const acc = event.accelerationIncludingGravity || event.acceleration;
      if (!acc) return;
      const x = acc.x ?? 0;
      const y = acc.y ?? 0;
      const z = acc.z ?? 0;
      const mag = Math.sqrt(x * x + y * y + z * z);
      motionEventsActiveRef.current = true;

      const now = Date.now();
      // Peak threshold (~11.4 m/s² with gravity, or ~2.2 m/s² linear)
      const isGravityIncluded = Boolean(event.accelerationIncludingGravity);
      const threshold = isGravityIncluded ? 11.4 : 2.2;
      if (mag > threshold && now - lastSamplePeak >= 250) {
        lastSamplePeak = now;
        cadenceGateRef.current.recordPeak(now);
      }
    };

    window.addEventListener('devicemotion', handleMotion, { passive: true });
    return () => {
      window.removeEventListener('devicemotion', handleMotion);
      motionEventsActiveRef.current = false;
    };
  }, [isEnabled]);

  const setWeightKg = useCallback((kg: number) => {
    const safe = clampNonNegative(kg);
    if (safe >= 20 && safe <= 300) {
      setWeightKgState(Math.round(safe));
    }
  }, []);

  const setHeightCm = useCallback((cm: number | null) => {
    if (cm === null) {
      setHeightCmState(null);
      return;
    }
    const safe = clampNonNegative(cm);
    if (safe >= 100 && safe <= 250) {
      setHeightCmState(Math.round(safe));
    }
  }, []);

  const processGeoDelta = useCallback(
    (nextPos: StepCounterGeoPosition | null) => {
      const cadenceVerified = motionEventsActiveRef.current
        ? cadenceGateRef.current.isWalkingVerified(Date.now())
        : null;

      const result = evaluateGpsSegment(lastGeoRef.current, nextPos, {
        weightKg,
        heightCm,
        cadenceVerified,
      });

      lastGeoRef.current = result.nextPrevious;
      if (result.shouldResetCarryover) {
        uncountedMetersRef.current = 0;
      }

      if (!result.accepted) return;

      const phase = currentPhaseRef.current;

      setDistanceMetersByPhase((prev) => ({
        ...prev,
        [phase]: clampNonNegative(prev[phase]) + result.distanceMeters,
      }));

      setCaloriesByPhase((prev) => ({
        ...prev,
        [phase]: clampNonNegative(prev[phase]) + result.caloriesKcal,
      }));

      uncountedMetersRef.current += result.distanceMeters;
      const estimatedSteps = Math.floor(uncountedMetersRef.current / result.strideMeters);
      if (estimatedSteps > 0) {
        uncountedMetersRef.current -= estimatedSteps * result.strideMeters;
        setStepsByPhase((prev) => ({
          ...prev,
          [phase]: Math.floor(clampNonNegative(prev[phase])) + estimatedSteps,
        }));
      }
    },
    [weightKg, heightCm]
  );

  // Consume the single shared geoPosition stream from MapQuestView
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
      cadenceGateRef.current.reset();
      return;
    }
    lastGeoRef.current = geoPosition;
    uncountedMetersRef.current = 0;
    cadenceGateRef.current.reset();
    setIsEnabled(true);
  }, [isEnabled, geoPosition]);

  const resetSteps = useCallback(() => {
    setStepsByPhase(createEmptyPhaseMap());
    setDistanceMetersByPhase(createEmptyPhaseMap());
    setCaloriesByPhase(createEmptyPhaseMap());
    uncountedMetersRef.current = 0;
    cadenceGateRef.current.reset();
    lastGeoRef.current = geoPosition;
  }, [geoPosition]);

  const totalDistanceMeters =
    distanceMetersByPhase[1] +
    distanceMetersByPhase[2] +
    distanceMetersByPhase[3] +
    distanceMetersByPhase[4];

  const totalCalories =
    caloriesByPhase[1] +
    caloriesByPhase[2] +
    caloriesByPhase[3] +
    caloriesByPhase[4];

  // Sync step stats to Supabase (quest_step_stats) when online
  useEffect(() => {
    if (!isHydrated || totalSteps === 0) return;
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;

    const timer = setTimeout(async () => {
      try {
        const session = await ensurePlayerSession();
        if (!session?.user?.id) return;
        await (supabase as any).from('quest_step_stats').upsert(
          {
            user_id: session.user.id,
            steps_by_phase: stepsByPhase,
            distance_meters_by_phase: distanceMetersByPhase,
            calories_by_phase: caloriesByPhase,
            total_steps: totalSteps,
            total_distance_meters: totalDistanceMeters,
            total_calories: totalCalories,
            bonus_xp: getStepBonusXp(claimed10kMilestones),
            weight_kg: weightKg,
            height_cm: heightCm,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'user_id' }
        );
      } catch {
        // Offline or table not yet provisioned; local storage remains source of truth
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [
    isHydrated,
    stepsByPhase,
    distanceMetersByPhase,
    caloriesByPhase,
    totalSteps,
    totalDistanceMeters,
    totalCalories,
    claimed10kMilestones,
    weightKg,
    heightCm,
  ]);

  return {
    isEnabled,
    toggleEnabled,
    stepsByPhase,
    totalSteps,
    distanceMetersByPhase,
    totalDistanceMeters,
    caloriesByPhase,
    totalCalories,
    weightKg,
    setWeightKg,
    heightCm,
    setHeightCm,
    claimed10kMilestones,
    stepBonusXp: getStepBonusXp(claimed10kMilestones),
    resetSteps,
  };
}
