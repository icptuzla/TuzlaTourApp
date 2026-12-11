import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Globe, Trophy, MapPin, Compass, Eye } from 'lucide-react';
import { Language } from '../types';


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
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const moveCountRef = useRef(0);
  const hasTriggeredConfettiRef = useRef(false);

  // Trigger grand celebration confetti when modal opens
  useEffect(() => {
    if (isOpen) {
      setIsScratched(false);
      isDrawingRef.current = false;
      lastPointRef.current = null;
      moveCountRef.current = 0;
      hasTriggeredConfettiRef.current = false;

      // Haptic feedback
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try {
          navigator.vibrate([150, 60, 150]);
        } catch (_) {}
      }
    }
  }, [isOpen]);

  // Initialize gold foil scratch canvas
  useEffect(() => {
    if (!isOpen || isScratched) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#d97706');
    gradient.addColorStop(0.35, '#fde047');
    gradient.addColorStop(0.65, '#f59e0b');
    gradient.addColorStop(1, '#b45309');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Subtle diagonal foil sheen lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 2;
    for (let x = -height; x < width + height; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.6, height);
      ctx.stroke();
    }

    // Center prompt text on foil
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 18px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      lang === 'bs' ? 'OGREBI ZA OTKRIĆE' : 'SCRATCH TO REVEAL',
      width / 2,
      height / 2
    );
  }, [isOpen, isScratched, lang]);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const scratchAt = (from: { x: number; y: number } | null, to: { x: number; y: number }) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 52;

    ctx.beginPath();
    if (from) {
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
    } else {
      ctx.arc(to.x, to.y, 26, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    ctx.stroke();
  };

  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || isScratched) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;
    let total = 0;
    // Sample every 16th pixel for fast progress check
    for (let i = 3; i < data.length; i += 64) {
      total += 1;
      if (data[i] < 128) cleared += 1;
    }
    if (total > 0 && cleared / total >= 0.45) {
      handleFullReveal();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isScratched) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getCanvasPoint(e);
    if (!pt) return;
    lastPointRef.current = pt;
    scratchAt(null, pt);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isScratched) return;
    const pt = getCanvasPoint(e);
    if (!pt) return;
    scratchAt(lastPointRef.current, pt);
    lastPointRef.current = pt;
    moveCountRef.current += 1;
    if (moveCountRef.current % 10 === 0) {
      checkScratchProgress();
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkScratchProgress();
  };

  const handleFullReveal = () => {
    setIsScratched(true);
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
                  <canvas
                    ref={canvasRef}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    className="absolute inset-0 z-10 w-full h-full cursor-crosshair touch-none"
                    aria-label={lang === 'bs' ? 'Ogrebite zlatnu foliju za otkrivanje' : 'Scratch the gold foil to reveal'}
                  />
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

