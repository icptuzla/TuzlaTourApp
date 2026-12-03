import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Globe, Trophy, MapPin, Compass, ExternalLink } from 'lucide-react';
import { Language } from '../types';

const TVRTKO_SCRATCH_FALLBACK_URL =
  'https://www.scraaatch.com/en/s/57d1dbd743604036a8561c7a593d286c';

interface TvrtkoScratchCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onNavigateToStone?: () => void;
}

export const TvrtkoScratchCardModal: React.FC<TvrtkoScratchCardModalProps> = ({
  isOpen,
  onClose,
  lang,
  onNavigateToStone,
}) => {
  const [isScratched, setIsScratched] = useState(false);
  const [scratchProgress, setScratchProgress] = useState(0);
  const [tapCount, setTapCount] = useState(0);
  const hasTriggeredConfettiRef = useRef(false);

  // Trigger grand celebration confetti when modal opens
  useEffect(() => {
    if (isOpen) {
      setIsScratched(false);
      setScratchProgress(0);
      setTapCount(0);
      hasTriggeredConfettiRef.current = false;

      // Haptic feedback
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try {
          navigator.vibrate([150, 60, 150]);
        } catch (_) {}
      }

      // Initial celebration cannon
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#fbbf24', '#f59e0b', '#38bdf8', '#3b82f6', '#ffffff'],
        });
      } catch (_) {}
    }
  }, [isOpen]);

  // Lightweight three-tap reveal: no scratch canvas or pixel sampling.
  const handleRevealTap = () => {
    if (isScratched) return;
    const nextTapCount = tapCount + 1;
    setTapCount(nextTapCount);
    setScratchProgress(Math.round((nextTapCount / 3) * 100));
    if (nextTapCount >= 3) handleFullReveal();
  };

  const handleFullReveal = () => {
    setIsScratched(true);
    setScratchProgress(100);
    if (!hasTriggeredConfettiRef.current) {
      hasTriggeredConfettiRef.current = true;
      void import('canvas-confetti').then(({ default: confetti }) => {
        confetti({
          particleCount: 48,
          spread: 65,
          origin: { y: 0.5 },
          colors: ['#fbbf24', '#f59e0b', '#38bdf8', '#ffffff'],
        });
      }).catch(() => {});
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[8000] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
        >
          {/* Scratch Card Modal Overlay: covers ~70% of screen */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-[92vw] max-w-sm sm:max-w-md h-[72vh] max-h-[640px] bg-gradient-to-b from-slate-900 via-[#1a1429] to-slate-950 border-2 border-amber-400/80 rounded-3xl shadow-[0_20px_60px_rgba(245,158,11,0.35)] flex flex-col overflow-hidden"
          >
            {/* Header / Celebration banner */}
            <div className="relative px-5 pt-4 pb-3 bg-gradient-to-r from-amber-500/20 via-yellow-400/20 to-amber-600/20 border-b border-amber-400/30 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-md">
                  <Trophy className="w-4 h-4 fill-slate-950" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-amber-400 tracking-widest block">
                    {lang === 'bs' ? 'Čestitamo! Otključano' : 'Congratulations! Unlocked'}
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-white tracking-tight uppercase">
                    {lang === 'bs' ? 'Ogrebi za otkriće' : 'Scratch to reveal'}
                  </h3>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Subtitle / Instructions */}
            <div className="px-5 py-2 bg-slate-900/60 flex items-center justify-between text-[11px] text-amber-200/80 font-bold border-b border-white/5 shrink-0">
              <span className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-amber-400" />
                {isScratched
                  ? lang === 'bs'
                    ? 'Tajna je otkrivena!'
                    : 'Secret Revealed!'
                  : lang === 'bs'
                    ? 'Prstom pređite preko zlatne folije'
                    : 'Scratch the gold foil with your finger'}
              </span>
              {!isScratched && (
                <button
                  type="button"
                  onClick={handleFullReveal}
                  className="text-amber-400 hover:text-amber-300 underline font-black text-[10px] uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3 h-3" />
                  {lang === 'bs' ? 'Otkrij sve' : 'Reveal All'}
                </button>
              )}
            </div>

            {/* Central Scratch Container */}
            <div className="relative flex-1 p-3.5 flex flex-col items-center justify-center overflow-hidden scratch-card-stage">
              <div
                ref={containerRef}
                className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-amber-400/40 bg-slate-950 shadow-inner flex flex-col scratch-card-surface"
              >
                {/* ── Beneath Canvas: Revealed Content ── */}
                <div className="absolute inset-0 flex flex-col bg-gradient-to-b from-stone-900 via-stone-950 to-black select-none">
                  {/* Revealed Image: TuzlaBanKulinStone.webp */}
                  <div className="flex-1 relative w-full overflow-hidden flex items-center justify-center p-2">
                    <img
                      src="/assets/Gallery/QuestQRLocations/TuzlaBanKulinStone.webp"
                      alt={lang === 'bs' ? 'Kameni spomenik Povelje Kulina bana' : 'Stone monument of the Charter of Kulin Ban'}
                      className="w-full h-full object-contain rounded-xl drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]"
                      onError={(e) => {
                        // Fallback in case of secondary path
                        (e.target as HTMLImageElement).src = '/assets/TuzlaBanKulinStone.webp';
                      }}
                    />
                  </div>

                  {/* ── Text at bottom: "I am in this park. Find Me" ── */}
                  <div className="px-4 py-3 bg-gradient-to-t from-black via-stone-900/95 to-transparent flex flex-col items-center text-center shrink-0">
                    <p className="text-base sm:text-lg font-black text-amber-300 uppercase tracking-wider drop-shadow-[0_2px_10px_rgba(251,191,36,0.5)]">
                      {lang === 'bs' ? 'Povelja Kulina bana' : "Kulin Ban's Charter"}
                    </p>
                    <p className="text-[11px] font-bold text-amber-100/70 mt-0.5">
                      {lang === 'bs'
                        ? 'Kameni spomenik Povelje Kulina bana nalazi se ovdje u parku Kralja Tvrtka.'
                        : 'The stone monument of the Charter of Kulin Ban stands here in King Tvrtko Park.'}
                    </p>
                  </div>
                </div>

                {!isScratched && (
                  <button
                    type="button"
                    onClick={handleRevealTap}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-gradient-to-br from-amber-500/95 via-yellow-300/95 to-amber-700/95 text-slate-950"
                    aria-label={lang === 'bs' ? 'Dodirnite tri puta za otkrivanje' : 'Tap three times to reveal'}
                  >
                    <span className="text-lg font-black uppercase tracking-widest">
                      {lang === 'bs' ? 'Dodirnite za otkrivanje' : 'Tap to reveal'}
                    </span>
                    <span className="mt-3 text-sm font-bold">{tapCount}/3</span>
                    <span className="mt-2 flex gap-2">
                      {[0, 1, 2].map((index) => (
                        <span key={index} className={`h-2.5 w-2.5 rounded-full ${index < tapCount ? 'bg-slate-950' : 'bg-white/80'}`} />
                      ))}
                    </span>
                  </button>
                )}

              </div>
            </div>

            {/* Footer with Hint / Coordinates navigation action */}
            <div className="px-5 pb-4 pt-2 bg-slate-900/80 border-t border-white/10 flex items-center justify-between gap-3 shrink-0">
              <div className="flex min-w-0 flex-col items-start gap-1">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-300 font-bold">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>44.538791, 18.678778</span>
                </div>
                <a
                  href={TVRTKO_SCRATCH_FALLBACK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[10px] font-bold text-amber-300 underline underline-offset-2 hover:text-amber-200"
                >
                  <ExternalLink className="w-3 h-3 shrink-0" />
                  {lang === 'bs' ? 'Kartica ne radi? Probaj online' : 'Card not working? Try online'}
                </a>
              </div>

              {onNavigateToStone && (
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToStone();
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" />
                  {lang === 'bs' ? 'Pronađi me' : 'Find Me'}
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

