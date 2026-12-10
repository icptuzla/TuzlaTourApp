import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Footprints, Power, RotateCcw, X, CheckCircle2, Activity, Zap, SlidersHorizontal } from 'lucide-react';
import { Language } from '../types.ts';
import {
  PhaseCaloriesMap,
  PhaseDistanceMap,
  PhaseStepsMap,
  QuestPhaseNumber,
} from '../hooks/useQuestStepCounter.ts';
import { STEPS_PER_XP_MILESTONE, XP_PER_10K_MILESTONE } from '../utils/stepCounterEngine.ts';

interface QuestStepCounterModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  isEnabled: boolean;
  onToggleEnabled: () => void;
  stepsByPhase: PhaseStepsMap;
  totalSteps: number;
  distanceMetersByPhase: PhaseDistanceMap;
  totalDistanceMeters: number;
  caloriesByPhase: PhaseCaloriesMap;
  totalCalories: number;
  weightKg: number;
  onChangeWeightKg: (kg: number) => void;
  heightCm: number | null;
  onChangeHeightCm: (cm: number | null) => void;
  stepBonusXp: number;
  currentPhase: QuestPhaseNumber;
  isGrandFinaleDone: boolean;
  onReset: () => void;
}

const COPY: Record<
  Language,
  {
    title: string;
    subtitle: string;
    on: string;
    off: string;
    totalSteps: string;
    distance: string;
    calories: string;
    phaseActivity: string;
    trackingNote: string;
    byPhase: string;
    active: string;
    done: string;
    reset: string;
    confirmReset: string;
    cancel: string;
    close: string;
    xpMilestoneTitle: string;
    xpMilestoneDesc: string;
    xpEarned: string;
    biometrics: string;
    weightLabel: string;
    heightLabel: string;
    autoStride: string;
    phases: Record<QuestPhaseNumber, string>;
  }
> = {
  bs: {
    title: 'Šetnjom do zdravlja',
    subtitle: 'Tuzla Quest praćenje aktivnosti',
    on: 'UKLJUČENO',
    off: 'ISKLJUČENO',
    totalSteps: 'Ukupno koraka',
    distance: 'Udaljenost',
    calories: 'Kalorije',
    phaseActivity: 'AKTIVNOST OVE FAZE',
    trackingNote: 'GPS + senzor kadence sprečavaju lažno brojanje trešnjom telefona.',
    byPhase: 'Koraci po fazama',
    active: 'Aktivna',
    done: 'Završeno',
    reset: 'Resetuj',
    confirmReset: 'Potvrdi reset?',
    cancel: 'Otkaži',
    close: 'Zatvori',
    xpMilestoneTitle: '10.000 koraka po fazi = +100 XP',
    xpMilestoneDesc: 'Svaka faza sa 10.000 koraka dodaje +100 XP na vaš Player Dashboard.',
    xpEarned: 'Osvojeno',
    biometrics: 'Biometrija (korak i MET)',
    weightLabel: 'Težina (kg)',
    heightLabel: 'Visina (cm)',
    autoStride: 'Auto (0.76m)',
    phases: {
      1: 'Faza 1 • Stari Grad',
      2: 'Faza 2 • Srednjovjekovna Bosanska Kraljevina',
      3: 'Faza 3 • Panonski Mornar',
      4: 'Faza 4 • Bingo Finale',
    },
  },
  en: {
    title: 'Walking to Health',
    subtitle: 'Tuzla Quest activity tracker',
    on: 'ON',
    off: 'OFF',
    totalSteps: 'Total steps',
    distance: 'Distance',
    calories: 'Calories',
    phaseActivity: 'THIS PHASE ACTIVITY',
    trackingNote: 'GPS + cadence validation prevents shake-spoofing and drift.',
    byPhase: 'Steps by phase',
    active: 'Active',
    done: 'Done',
    reset: 'Reset',
    confirmReset: 'Confirm reset?',
    cancel: 'Cancel',
    close: 'Close',
    xpMilestoneTitle: '10,000 Steps / Phase = +100 XP',
    xpMilestoneDesc: 'Each quest phase reaching 10,000 steps awards +100 XP to Player Dashboard.',
    xpEarned: 'Earned',
    biometrics: 'Biometrics (Stride & MET)',
    weightLabel: 'Weight (kg)',
    heightLabel: 'Height (cm)',
    autoStride: 'Default (0.76m)',
    phases: {
      1: 'Phase 1 • Old Town',
      2: 'Phase 2 • Medieval Bosnian Kingdom',
      3: 'Phase 3 • Pannonian Sailor',
      4: 'Phase 4 • Bingo Final',
    },
  },
  de: {
    title: 'Zu Fuß zur Gesundheit',
    subtitle: 'Tuzla Quest Aktivitätstracker',
    on: 'EIN',
    off: 'AUS',
    totalSteps: 'Schritte gesamt',
    distance: 'Distanz',
    calories: 'Kalorien',
    phaseActivity: 'AKTIVITÄT DIESER PHASE',
    trackingNote: 'GPS + Kadenz-Prüfung verhindert Schüttel-Manipulation.',
    byPhase: 'Schritte pro Phase',
    active: 'Aktiv',
    done: 'Fertig',
    reset: 'Zurücksetzen',
    confirmReset: 'Zurücksetzen bestätigen?',
    cancel: 'Abbrechen',
    close: 'Schließen',
    xpMilestoneTitle: '10.000 Schritte / Phase = +100 XP',
    xpMilestoneDesc: 'Jede Quest-Phase mit 10.000 Schritten gibt +100 XP im Player Dashboard.',
    xpEarned: 'Verdient',
    biometrics: 'Biometrie (Schritt & MET)',
    weightLabel: 'Gewicht (kg)',
    heightLabel: 'Größe (cm)',
    autoStride: 'Standard (0.76m)',
    phases: {
      1: 'Phase 1 • Altstadt',
      2: 'Phase 2 • Mittelalterliches Bosnisches Königreich',
      3: 'Phase 3 • Pannonischer Seemann',
      4: 'Phase 4 • Bingo Finale',
    },
  },
  tr: {
    title: 'Sağlık İçin Yürüyüş',
    subtitle: 'Tuzla Quest aktivite takibi',
    on: 'AÇIK',
    off: 'KAPALI',
    totalSteps: 'Toplam adım',
    distance: 'Mesafe',
    calories: 'Kalori',
    phaseActivity: 'BU AŞAMANIN AKTİVİTESİ',
    trackingNote: 'GPS + kadans doğrulaması telefon sallama hilesini engeller.',
    byPhase: 'Aşamalara göre adımlar',
    active: 'Aktif',
    done: 'Tamam',
    reset: 'Sıfırla',
    confirmReset: 'Sıfırlamayı onayla?',
    cancel: 'İptal',
    close: 'Kapat',
    xpMilestoneTitle: 'Aşama Başına 10.000 Adım = +100 XP',
    xpMilestoneDesc: '10.000 adıma ulaşan her aşama Oyuncu Paneline +100 XP ekler.',
    xpEarned: 'Kazanılan',
    biometrics: 'Biyometri (Adım & MET)',
    weightLabel: 'Kilo (kg)',
    heightLabel: 'Boy (cm)',
    autoStride: 'Varsayılan (0.76m)',
    phases: {
      1: 'Aşama 1 • Eski Şehir',
      2: 'Aşama 2 • Orta Çağ Bosna Krallığı',
      3: 'Aşama 3 • Panonyalı Denizci',
      4: 'Aşama 4 • Bingo Finali',
    },
  },
};

const formatMeters = (meters: number): string => {
  const safe = Math.max(0, meters || 0);
  if (safe >= 1000) {
    return `${(safe / 1000).toFixed(2)} km`;
  }
  return `${Math.round(safe)} m`;
};

export const QuestStepCounterModal: React.FC<QuestStepCounterModalProps> = ({
  isOpen,
  onClose,
  lang,
  isEnabled,
  onToggleEnabled,
  stepsByPhase,
  totalSteps,
  distanceMetersByPhase,
  totalDistanceMeters,
  caloriesByPhase,
  totalCalories,
  weightKg,
  onChangeWeightKg,
  heightCm,
  onChangeHeightCm,
  stepBonusXp,
  currentPhase,
  isGrandFinaleDone,
  onReset,
}) => {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [showBiometrics, setShowBiometrics] = useState(false);
  const [weightDraft, setWeightDraft] = useState(String(weightKg));
  const [heightDraft, setHeightDraft] = useState(heightCm !== null ? String(heightCm) : '');

  useEffect(() => {
    setWeightDraft(String(weightKg));
  }, [weightKg]);

  useEffect(() => {
    setHeightDraft(heightCm !== null ? String(heightCm) : '');
  }, [heightCm]);

  // Escape key dismissal
  useEffect(() => {
    if (!isOpen) {
      setConfirmingReset(false);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const t = COPY[lang] || COPY.en;
  const maxPhaseSteps = Math.max(1, ...Object.values(stepsByPhase));
  const phaseSteps = stepsByPhase[currentPhase] || 0;
  const phaseDistanceMeters = distanceMetersByPhase[currentPhase] || 0;
  const phaseCalories = Math.round(caloriesByPhase[currentPhase] || 0);
  const phaseNumbers: QuestPhaseNumber[] = [1, 2, 3, 4];

  const stepsIntoCurrentMilestone = Math.min(phaseSteps, STEPS_PER_XP_MILESTONE);
  const milestonePct = Math.min(100, Math.round((stepsIntoCurrentMilestone / STEPS_PER_XP_MILESTONE) * 100));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[6500] flex items-center justify-center bg-slate-950/75 backdrop-blur-md p-4 font-quicksand"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="step-counter-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm max-h-[90vh] overflow-y-auto rounded-3xl border border-amber-400/25 bg-slate-900/95 p-4 text-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-2xl border ${
                    isEnabled
                      ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                      : 'border-white/15 bg-white/5 text-slate-400'
                  }`}
                >
                  <Footprints size={18} />
                </div>
                <div>
                  <h3 id="step-counter-modal-title" className="text-sm font-black tracking-tight text-white leading-tight">
                    {t.title}
                  </h3>
                  <p className="text-[11px] font-medium text-slate-400">{t.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowBiometrics((prev) => !prev)}
                  className={`flex h-8 w-8 items-center justify-center rounded-xl transition-colors ${
                    showBiometrics ? 'bg-amber-400/20 text-amber-300' : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                  }`}
                  aria-label={t.biometrics}
                  title={t.biometrics}
                >
                  <SlidersHorizontal size={15} />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
                  aria-label={t.close}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Optional Biometrics Panel */}
            {showBiometrics && (
              <div className="mt-3 rounded-2xl border border-white/10 bg-slate-950/60 p-3 space-y-2">
                <div className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                  {t.biometrics}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="block">
                    <span className="text-[10px] font-bold text-slate-400">{t.weightLabel}</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={weightDraft}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/[^0-9]/g, '');
                        setWeightDraft(raw);
                        const num = Number(raw);
                        if (raw && num >= 20 && num <= 300) {
                          onChangeWeightKg(num);
                        }
                      }}
                      onBlur={() => {
                        const num = Number(weightDraft);
                        if (num >= 20 && num <= 300) {
                          onChangeWeightKg(num);
                        } else {
                          setWeightDraft(String(weightKg));
                        }
                      }}
                      className="mt-1 w-full rounded-xl border border-white/15 bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-white focus:border-amber-400 focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] font-bold text-slate-400">{t.heightLabel}</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      placeholder={t.autoStride}
                      value={heightDraft}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/[^0-9]/g, '');
                        setHeightDraft(raw);
                        if (!raw) {
                          onChangeHeightCm(null);
                          return;
                        }
                        const num = Number(raw);
                        if (num >= 100 && num <= 250) {
                          onChangeHeightCm(num);
                        }
                      }}
                      onBlur={() => {
                        if (!heightDraft.trim()) {
                          onChangeHeightCm(null);
                          return;
                        }
                        const num = Number(heightDraft);
                        if (num >= 100 && num <= 250) {
                          onChangeHeightCm(num);
                        } else {
                          setHeightDraft(heightCm !== null ? String(heightCm) : '');
                        }
                      }}
                      className="mt-1 w-full rounded-xl border border-white/15 bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* On / Off + Total Summary Card (unified first-class metrics) */}
            <div className="mt-3 rounded-2xl border border-white/10 bg-slate-950/70 p-3.5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {t.totalSteps}
                  </span>
                  <div className="flex items-baseline gap-2 mt-0.5 flex-wrap">
                    <span className="text-3xl font-black tabular-nums text-amber-300">
                      {totalSteps.toLocaleString()}
                    </span>
                    <span className="text-xs font-bold text-slate-300">
                      • {formatMeters(totalDistanceMeters)}
                    </span>
                    <span className="text-xs font-bold text-amber-200/80">
                      • {Math.round(totalCalories)} kcal
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onToggleEnabled}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-black uppercase tracking-wider border transition-all active:scale-95 shrink-0 ${
                    isEnabled
                      ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300 shadow-lg shadow-emerald-500/15'
                      : 'border-slate-600/60 bg-slate-800/80 text-slate-300 hover:bg-slate-700/80'
                  }`}
                  aria-pressed={isEnabled}
                >
                  <Power size={13} />
                  <span>{isEnabled ? t.on : t.off}</span>
                </button>
              </div>
            </div>

            {/* 10,000 Steps -> +10 XP Milestone Follow-up */}
            <div className="mt-3 rounded-2xl border border-amber-400/25 bg-amber-500/10 p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-black text-amber-300">
                  <Zap size={14} className="shrink-0" />
                  <span>{t.xpMilestoneTitle}</span>
                </div>
                <span className="rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-black text-amber-200">
                  {t.xpEarned}: +{stepBonusXp} XP
                </span>
              </div>
              <p className="mt-1 text-[10px] text-amber-100/80 leading-snug">{t.xpMilestoneDesc}</p>
              <div className="mt-2 flex items-center justify-between text-[10px] font-bold text-amber-200/90 tabular-nums">
                <span>
                  {stepsIntoCurrentMilestone.toLocaleString()} / {STEPS_PER_XP_MILESTONE.toLocaleString()}
                </span>
                <span>+{XP_PER_10K_MILESTONE} XP</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-900/80">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 transition-all duration-300"
                  style={{ width: `${milestonePct}%` }}
                />
              </div>
            </div>

            {/* Current quest phase activity */}
            <div className="mt-3 rounded-2xl border border-blue-400/25 bg-gradient-to-br from-[#102D55] to-[#1C416D] p-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-300">{t.phaseActivity}</span>
                <span className={`rounded-full px-2 py-1 text-[9px] font-black uppercase tracking-wide ${isEnabled ? 'bg-emerald-400/15 text-emerald-300' : 'bg-white/10 text-slate-300'}`}>
                  {isEnabled ? t.on : t.off}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-slate-950/25 px-2 py-2">
                  <Footprints size={15} className="mb-1 text-amber-300" />
                  <div className="text-lg font-black tabular-nums text-white">{phaseSteps.toLocaleString()}</div>
                  <div className="text-[9px] font-bold text-blue-100/75">{t.totalSteps}</div>
                </div>
                <div className="rounded-xl bg-slate-950/25 px-2 py-2">
                  <Activity size={15} className="mb-1 text-amber-300" />
                  <div className="text-lg font-black tabular-nums text-white">{formatMeters(phaseDistanceMeters)}</div>
                  <div className="text-[9px] font-bold text-blue-100/75">{t.distance}</div>
                </div>
                <div className="rounded-xl bg-slate-950/25 px-2 py-2">
                  <span className="mb-1 block text-base leading-[15px]">🔥</span>
                  <div className="text-lg font-black tabular-nums text-white">{phaseCalories}</div>
                  <div className="text-[9px] font-bold text-blue-100/75">{t.calories} · kcal</div>
                </div>
              </div>
              <p className="mt-2 text-[9px] leading-snug text-blue-100/70">{t.trackingNote}</p>
            </div>

            {/* Steps by Phase (reading directly from distanceMetersByPhase) */}
            <div className="mt-3.5">
              <div className="flex items-center justify-between px-1 mb-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  {t.byPhase}
                </span>
                <span className="text-[10px] font-semibold text-slate-500">{t.distance}</span>
              </div>

              <div className="space-y-2">
                {phaseNumbers.map((phase) => {
                  const steps = stepsByPhase[phase] || 0;
                  const distMeters = distanceMetersByPhase[phase] || 0;
                  const isDone = isGrandFinaleDone || phase < currentPhase;
                  const isActive = !isGrandFinaleDone && phase === currentPhase;
                  const pct = steps > 0 ? Math.max(6, Math.round((steps / maxPhaseSteps) * 100)) : 0;

                  return (
                    <div
                      key={phase}
                      className={`rounded-2xl border px-3 py-2.5 transition-colors ${
                        isActive
                          ? 'border-amber-400/40 bg-amber-400/10'
                          : isDone
                          ? 'border-emerald-400/25 bg-emerald-500/5'
                          : 'border-white/5 bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-1.5 min-w-0">
                          {isDone ? (
                            <CheckCircle2 size={13} className="shrink-0 text-emerald-400" />
                          ) : isActive ? (
                            <Activity size={13} className="shrink-0 text-amber-300" />
                          ) : (
                            <span className="h-2 w-2 shrink-0 rounded-full bg-slate-600 ml-0.5 mr-0.5" />
                          )}
                          <span className="truncate font-bold text-slate-100">
                            {t.phases[phase]}
                          </span>
                          {isActive && (
                            <span className="shrink-0 rounded-full bg-amber-400/20 px-1.5 py-0.5 text-[9px] font-black uppercase text-amber-300">
                              {t.active}
                            </span>
                          )}
                          {isDone && (
                            <span className="shrink-0 rounded-full bg-emerald-400/15 px-1.5 py-0.5 text-[9px] font-black uppercase text-emerald-300">
                              {t.done}
                            </span>
                          )}
                        </div>

                        <div className="shrink-0 text-right tabular-nums">
                          <span className="font-black text-white">{steps.toLocaleString()}</span>
                          <span className="ml-1.5 text-[10px] font-semibold text-slate-400">
                            ({formatMeters(distMeters)})
                          </span>
                        </div>
                      </div>

                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            isDone
                              ? 'bg-emerald-400'
                              : isActive
                              ? 'bg-amber-400'
                              : 'bg-sky-400/70'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer with two-step confirmation guard on Reset */}
            <div className="mt-4 flex items-center justify-between gap-2 pt-2 border-t border-white/10">
              {!confirmingReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
                >
                  <RotateCcw size={13} />
                  <span>{t.reset}</span>
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onReset();
                      setConfirmingReset(false);
                    }}
                    className="rounded-xl bg-red-500/20 border border-red-400/50 px-2.5 py-1.5 text-xs font-black text-red-200 hover:bg-red-500/30 transition-colors"
                  >
                    {t.confirmReset}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="rounded-xl px-2 py-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
                  >
                    {t.cancel}
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-black uppercase tracking-wider text-slate-950 hover:bg-amber-300 active:scale-95 transition-all"
              >
                {t.close}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuestStepCounterModal;
