import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Footprints, Power, RotateCcw, X, CheckCircle2, Activity } from 'lucide-react';
import { Language } from '../types.ts';
import { METERS_PER_STEP, PhaseDistanceMap, PhaseStepsMap, QuestPhaseNumber } from '../hooks/useQuestStepCounter.ts';

interface QuestStepCounterModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  isEnabled: boolean;
  onToggleEnabled: () => void;
  stepsByPhase: PhaseStepsMap;
  totalSteps: number;
  distanceMetersByPhase: PhaseDistanceMap;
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
    close: string;
    phases: Record<QuestPhaseNumber, string>;
  }
> = {
  bs: {
    title: 'Brojač Koraka',
    subtitle: 'Tuzla Quest praćenje aktivnosti',
    on: 'UKLJUČENO',
    off: 'ISKLJUČENO',
    totalSteps: 'Ukupno koraka',
    distance: 'Procijenjena udaljenost',
    calories: 'Procijenjene kalorije',
    phaseActivity: 'AKTIVNOST OVE FAZE',
    trackingNote: 'Bilježi se samo kretanje tokom trenutne faze potrage.',
    byPhase: 'Koraci po fazama',
    active: 'Aktivna',
    done: 'Završeno',
    reset: 'Resetuj',
    close: 'Zatvori',
    phases: {
      1: 'Faza 1 • Stari Grad',
      2: 'Faza 2 • Srednjovjekovna Bosanska Kraljevina',
      3: 'Faza 3 • Panonski Mornar',
      4: 'Faza 4 • Bingo Finale',
    },
  },
  en: {
    title: 'Step Counter',
    subtitle: 'Tuzla Quest activity tracker',
    on: 'ON',
    off: 'OFF',
    totalSteps: 'Total steps',
    distance: 'Estimated distance',
    calories: 'Estimated calories',
    phaseActivity: 'THIS PHASE ACTIVITY',
    trackingNote: 'Activity is counted only while this quest phase is active.',
    byPhase: 'Steps by phase',
    active: 'Active',
    done: 'Done',
    reset: 'Reset',
    close: 'Close',
    phases: {
      1: 'Phase 1 • Old Town',
      2: 'Phase 2 • Medieval Bosnian Kingdom',
      3: 'Phase 3 • Pannonian Sailor',
      4: 'Phase 4 • Bingo Final',
    },
  },
  de: {
    title: 'Schrittzähler',
    subtitle: 'Tuzla Quest Aktivitätstracker',
    on: 'EIN',
    off: 'AUS',
    totalSteps: 'Schritte gesamt',
    distance: 'Geschätzte Distanz',
    calories: 'Geschätzte Kalorien',
    phaseActivity: 'AKTIVITÄT DIESER PHASE',
    trackingNote: 'Aktivität wird nur während der aktuellen Quest-Phase erfasst.',
    byPhase: 'Schritte pro Phase',
    active: 'Aktiv',
    done: 'Fertig',
    reset: 'Zurücksetzen',
    close: 'Schließen',
    phases: {
      1: 'Phase 1 • Altstadt',
      2: 'Phase 2 • Mittelalterliches Bosnisches Königreich',
      3: 'Phase 3 • Pannonischer Seemann',
      4: 'Phase 4 • Bingo Finale',
    },
  },
  tr: {
    title: 'Adım Sayar',
    subtitle: 'Tuzla Quest aktivite takibi',
    on: 'AÇIK',
    off: 'KAPALI',
    totalSteps: 'Toplam adım',
    distance: 'Tahmini mesafe',
    calories: 'Tahmini kalori',
    phaseActivity: 'BU AŞAMANIN AKTİVİTESİ',
    trackingNote: 'Aktivite yalnızca mevcut görev aşamasında kaydedilir.',
    byPhase: 'Aşamalara göre adımlar',
    active: 'Aktif',
    done: 'Tamam',
    reset: 'Sıfırla',
    close: 'Kapat',
    phases: {
      1: 'Aşama 1 • Eski Şehir',
      2: 'Aşama 2 • Orta Çağ Bosna Krallığı',
      3: 'Aşama 3 • Panonyalı Denizci',
      4: 'Aşama 4 • Bingo Finali',
    },
  },
};

const formatDistance = (steps: number): string => {
  const meters = Math.round(steps * METERS_PER_STEP);
  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(2)} km`;
  }
  return `${meters} m`;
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
  currentPhase,
  isGrandFinaleDone,
  onReset,
}) => {
  const t = COPY[lang] || COPY.en;
  const maxPhaseSteps = Math.max(1, ...Object.values(stepsByPhase));\n  const phaseSteps = stepsByPhase[currentPhase] || 0;\n  const phaseDistanceMeters = distanceMetersByPhase[currentPhase] || 0;\n  const phaseDistanceKm = phaseDistanceMeters / 1000;\n  // Approximation for a 70 kg adult: about 0.5 kcal per kg per kilometre walked.\n  const phaseCalories = Math.round(0.5 * 70 * phaseDistanceKm);\n  const formatMeters = (meters: number): string => meters >= 1000 ? `${(meters / 1000).toFixed(2)} km` : `${Math.round(meters)} m`;
  const phaseNumbers: QuestPhaseNumber[] = [1, 2, 3, 4];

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
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-amber-400/25 bg-slate-900/95 p-4 text-white shadow-2xl"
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
                  <h3 className="text-sm font-black tracking-tight text-white leading-tight">
                    {t.title}
                  </h3>
                  <p className="text-[11px] font-medium text-slate-400">{t.subtitle}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
                aria-label={t.close}
              >
                <X size={16} />
              </button>
            </div>

            {/* On / Off + Total Summary Card */}
            <div className="mt-3 rounded-2xl border border-white/10 bg-slate-950/70 p-3.5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {t.totalSteps}
                  </span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-3xl font-black tabular-nums text-amber-300">
                      {totalSteps.toLocaleString()}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      • {formatDistance(totalSteps)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onToggleEnabled}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-black uppercase tracking-wider border transition-all active:scale-95 ${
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

            {/* Current quest phase activity: derived from the same shared GPS stream as steps. */}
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

            {/* Steps by Phase */}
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
                            ({formatDistance(steps)})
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

            {/* Footer */}
            <div className="mt-4 flex items-center justify-between gap-2 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={onReset}
                className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
              >
                <RotateCcw size={13} />
                <span>{t.reset}</span>
              </button>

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

