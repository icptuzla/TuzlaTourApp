import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Check, Sparkles, Crown, Compass, Shield, ArrowRight, Share2 } from 'lucide-react';
import { Language } from '../types';
import { OnlineVideoPlayer } from './OnlineVideoPlayer';
import { shareQuestNativeOrCopy } from '../utils/shareQuestResults';

export interface PhaseCelebrationModalProps {
  phase: 1 | 2 | 3 | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onContinue?: () => void;
}

export const PhaseCelebrationModal: React.FC<PhaseCelebrationModalProps> = ({
  phase,
  isOpen,
  onClose,
  lang,
  onContinue,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [stampedVoucherUrl, setStampedVoucherUrl] = useState<string | null>(null);

  // Format date as YYYY-MM-DD HH:mm:ss
  const formatTimestamp = (date: Date) => {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  };

  // Stamp ISSUED and VAŽI DO (+24h) onto DISCOUNT_PANNONIAN_SAILOR.webp for Phase 2
  useEffect(() => {
    if (!isOpen || phase !== 2) {
      setStampedVoucherUrl(null);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/assets/DISCOUNT_PANNONIAN_SAILOR.webp';
    img.onload = () => {
      if (cancelled) return;
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0);

      const issuedDate = new Date();
      const validUntilDate = new Date(issuedDate.getTime() + 24 * 60 * 60 * 1000);
      const issuedStr = formatTimestamp(issuedDate);
      const validStr = formatTimestamp(validUntilDate);

      const fontSize = Math.max(12, Math.round(canvas.width * 0.024));
      ctx.font = `700 ${fontSize}px Inter, system-ui, sans-serif`;
      ctx.fillStyle = '#ffffff';
      ctx.textBaseline = 'middle';

      // Position right after "ISSUED:" and "VAŽI DO:" at the bottom bar (~90.2% height)
      const yPos = Math.round(canvas.height * 0.902);
      ctx.fillText(issuedStr, Math.round(canvas.width * 0.245), yPos);
      ctx.fillText(validStr, Math.round(canvas.width * 0.625), yPos);

      try {
        setStampedVoucherUrl(canvas.toDataURL('image/webp', 0.95));
      } catch {
        setStampedVoucherUrl('/assets/DISCOUNT_PANNONIAN_SAILOR.webp');
      }
    };
    img.onerror = () => {
      if (!cancelled) setStampedVoucherUrl('/assets/DISCOUNT_PANNONIAN_SAILOR.webp');
    };

    return () => {
      cancelled = true;
    };
  }, [isOpen, phase]);

  // Trigger celebration effects on open
  useEffect(() => {
    if (isOpen && phase) {
      setDownloadSuccess(false);

      // Gentle haptic feedback on supported mobile devices
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try {
          navigator.vibrate([120, 60, 180]);
        } catch (_) {}
      }

      // Phase-specific celebration confetti (dynamically imported for clean chunking)
      let cancelled = false;
      import('canvas-confetti')
        .then(({ default: confetti }) => {
          if (cancelled) return;
          if (phase === 1) {
            // Phase 1: Subtle winner confetti for Old Town completion
            confetti({
              particleCount: 55,
              spread: 60,
              origin: { y: 0.6 },
              colors: ['#38bdf8', '#f59e0b', '#94a3b8', '#ffffff', '#cbd5e1'],
            });
          } else if (phase === 2) {
            // Phase 2: Medieval Bosnian Kingdom royal emerald, gold & deep amber
            confetti({
              particleCount: 110,
              spread: 85,
              origin: { y: 0.55 },
              colors: ['#16a34a', '#eab308', '#ca8a04', '#15803d', '#fef08a', '#78350f'],
            });
          } else if (phase === 3) {
            // Phase 3: Pannonian Sailor azure ocean, cyan, gold & sapphire
            confetti({
              particleCount: 120,
              spread: 90,
              origin: { y: 0.55 },
              colors: ['#0284c7', '#38bdf8', '#06b6d4', '#fbbf24', '#ffffff', '#0369a1'],
            });
          }
        })
        .catch(() => {});

      return () => {
        cancelled = true;
      };
    }
  }, [isOpen, phase]);

  if (!isOpen || !phase) return null;

  // Asset configurations for each phase
  const config = {
    1: {
      assetUrl: 'https://cki4usi56q35b3t6.public.blob.vercel-storage.com/MesaSelimovic.mp4',
      filename: 'MesaSelimovic.mp4',
      badge: {
        bs: 'STARA ČARŠIJA · FAZA 1',
        en: 'OLD TOWN · PHASE 1',
        de: 'ALTSTADT · PHASE 1',
        tr: 'ESKİ ŞEHİR · AŞAMA 1',
      },
      title: {
        bs: 'Čestitamo! Završena faza: Stara Čaršija',
        en: 'Congratulations! Finished "Old Town"',
        de: 'Glückwunsch! Phase abgeschlossen: Altstadt',
        tr: 'Tebrikler! "Eski Şehir" tamamlandı',
      },
      subtitle: {
        bs: 'Otključali ste ekskluzivni video o Meši Selimoviću! Uživajte u priči o jednom od najvećih tuzlanskih pisaca.',
        en: 'You unlocked the exclusive Meša Selimović video reward! Enjoy the story of one of Tuzla\'s greatest writers.',
        de: 'Sie haben das exklusive Video über Meša Selimović freigeschaltet! Genießen Sie die Geschichte eines der größten Schriftsteller Tuzlas.',
        tr: 'Özel Meša Selimović video ödülünü açtınız! Tuzla\'nın en büyük yazarlarından birinin hikayesinin keyfini çıkarın.',
      },
      downloadLabel: {
        bs: 'Preuzmi video na telefon',
        en: 'Download Video to Phone',
        de: 'Video herunterladen',
        tr: 'Videoyu Telefona İndir',
      },
      continueLabel: {
        bs: 'Nastavi potragu',
        en: 'Continue Quest',
        de: 'Quest fortsetzen',
        tr: 'Göreve Devam Et',
      },
      theme: {
        border: 'border-slate-400/60 shadow-[0_20px_60px_rgba(148,163,184,0.3)]',
        headerBg: 'bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900',
        badgeBg: 'bg-slate-700/60 text-slate-200 border-slate-500/40',
        titleColor: 'text-white',
        btnPrimary: 'bg-gradient-to-r from-slate-200 to-white text-slate-950 hover:from-white hover:to-slate-100 shadow-lg shadow-white/10',
        btnSecondary: 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-600/50',
      },
    },
    2: {
      assetUrl: '/assets/DISCOUNT_PANNONIAN_SAILOR.webp',
      filename: 'DISCOUNT_PANNONIAN_SAILOR.webp',
      badge: {
        bs: 'PANONSKI MORNAR · FAZA 2',
        en: 'PANNONIAN SAILOR · PHASE 2',
        de: 'PANNONISCHER SEEMANN · PHASE 2',
        tr: 'PANNONIAN DENİZCİ · AŞAMA 2',
      },
      title: {
        bs: 'Čestitamo Panonski mornaru!',
        en: 'Congratulations Pannonian Sailor!',
        de: 'Glückwunsch Pannonischer Seemann!',
        tr: 'Tebrikler Pannonian Denizci!',
      },
      subtitle: {
        bs: 'Osvojili ste 30% popusta na ulaznicu za Panonska jezera! Vaučer vrijedi 24 sata od trenutka izdavanja.',
        en: 'You won a 30% discount on Pannonian Lakes entry ticket! Valid for 24 hours from the time of issue.',
        de: 'Sie haben 30 % Rabatt auf die Eintrittskarte der Pannonischen Seen gewonnen! Gültig für 24 Stunden ab Ausstellung.',
        tr: 'Panonya Gölleri giriş biletinde %30 indirim kazandınız! Düzenlendiği andan itibaren 24 saat geçerlidir.',
      },
      downloadLabel: {
        bs: 'Preuzmi vaučer (30% popusta)',
        en: 'Download 30% Discount Voucher',
        de: '30%-Rabattgutschein herunterladen',
        tr: '%30 İndirim Kuponunu İndir',
      },
      continueLabel: {
        bs: 'Nastavi potragu',
        en: 'Continue Quest',
        de: 'Quest fortsetzen',
        tr: 'Göreve Devam Et',
      },
      theme: {
        border: 'border-amber-400/80 shadow-[0_20px_70px_rgba(245,158,11,0.35)]',
        headerBg: 'bg-gradient-to-r from-amber-950 via-stone-950 to-amber-950',
        badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-400/50',
        titleColor: 'text-amber-200',
        btnPrimary: 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-stone-950 hover:brightness-110 shadow-lg shadow-amber-500/30',
        btnSecondary: 'bg-stone-900 hover:bg-stone-800 text-amber-300 border border-amber-500/40',
      },
    },
    3: {
      assetUrl: '/assets/digital_voucher_pannonian_sailor.webp',
      filename: 'Digital_Voucher_Pannonian_Sailor.webp',
      badge: {
        bs: 'PANONSKI MORNAR · FAZA 3',
        en: 'PANNONIAN SAILOR · PHASE 3',
        de: 'PANNONISCHER SEEMANN · PHASE 3',
        tr: 'PANNONIAN DENİZCİ · AŞAMA 3',
      },
      title: {
        bs: 'Čestitamo! Završen Panonski mornar',
        en: 'Congratulations! Finished "Pannonian Sailor"',
        de: 'Glückwunsch! Pannonischer Seemann abgeschlossen',
        tr: 'Tebrikler! "Pannonian Denizci" tamamlandı',
      },
      subtitle: {
        bs: 'Osvojili ste ekskluzivni digitalni vaučer Panonskog mornara! Sačuvajte ga na telefonu i nastavite igru prema Grand Finalu.',
        en: 'You received the exclusive Pannonian Sailor digital voucher! Save it on your phone and continue playing towards the Grand Finale.',
        de: 'Sie haben den exklusiven digitalen Gutschein für den Pannonischen Seemann erhalten! Auf dem Telefon speichern und weiterspielen.',
        tr: 'Özel Pannonian Denizci dijital kuponunu kazandınız! Telefonunuza kaydedin ve Büyük Finale doğru oynamaya devam edin.',
      },
      downloadLabel: {
        bs: 'Preuzmi digitalni vaučer',
        en: 'Download Digital Voucher',
        de: 'Digitalen Gutschein herunterladen',
        tr: 'Dijital Kuponu İndir',
      },
      continueLabel: {
        bs: 'Nastavi igru prema finalu',
        en: 'Continue to Play',
        de: 'Weiterspielen',
        tr: 'Oyuna Devam Et',
      },
      theme: {
        border: 'border-sky-400/80 shadow-[0_20px_70px_rgba(56,189,248,0.35)]',
        headerBg: 'bg-gradient-to-r from-sky-950 via-slate-950 to-sky-950',
        badgeBg: 'bg-sky-500/20 text-sky-300 border-sky-400/50',
        titleColor: 'text-sky-200',
        btnPrimary: 'bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400 text-slate-950 hover:brightness-110 shadow-lg shadow-sky-500/30',
        btnSecondary: 'bg-slate-900 hover:bg-slate-800 text-sky-300 border border-sky-500/40',
      },
    },
  }[phase];

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const targetUrl = phase === 2 && stampedVoucherUrl ? stampedVoucherUrl : config.assetUrl;
      const response = await fetch(targetUrl);
      if (!response.ok) throw new Error('Network response failed');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = config.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 3000);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.warn('[Celebration] Blob download failed, falling back to direct anchor:', err);
      const link = document.createElement('a');
      link.href = config.assetUrl;
      link.download = config.filename;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleContinue = () => {
    onClose();
    if (onContinue) onContinue();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[8600] bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-5"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 25 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 26, stiffness: 280 }}
          className={`w-full h-full max-w-3xl max-h-[92vh] bg-slate-950 border-2 rounded-[2rem] overflow-hidden flex flex-col ${config.theme.border}`}
        >
          {/* Header */}
          <div className={`p-4 sm:p-5 border-b border-white/10 ${config.theme.headerBg} shrink-0`}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${
                  phase === 1
                    ? 'bg-slate-200 text-slate-900'
                    : phase === 2
                    ? 'bg-amber-400 text-stone-950 border border-yellow-300'
                    : 'bg-sky-400 text-slate-950 border border-cyan-300'
                }`}>
                  {phase === 1 && <Sparkles className="w-6 h-6" />}
                  {phase === 2 && <Crown className="w-6 h-6 fill-stone-950" />}
                  {phase === 3 && <Compass className="w-6 h-6" />}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${config.theme.badgeBg}`}>
                      {config.badge[lang] || config.badge.en}
                    </span>
                    {phase === 2 && (
                      <span className="text-[10px] font-bold text-amber-400 flex items-center gap-1">
                        <Shield className="w-3 h-3" /> 1189.
                      </span>
                    )}
                  </div>
                  <h3 className={`text-base sm:text-lg font-black tracking-tight uppercase ${config.theme.titleColor}`}>
                    {config.title[lang] || config.title.en}
                  </h3>
                  <p className="text-xs text-slate-300/90 leading-relaxed mt-0.5 max-w-xl">
                    {config.subtitle[lang] || config.subtitle.en}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Interactive Content Area */}
          <div className="flex-1 relative bg-black overflow-hidden flex items-center justify-center">
            {phase === 1 && (
              <div className="w-full h-full flex items-center justify-center bg-black p-2 sm:p-4">
                <OnlineVideoPlayer
                  src={config.assetUrl}
                  lang={lang}
                  autoPlay
                  controls
                  className="w-full h-full max-h-[56vh] rounded-xl overflow-hidden"
                />
              </div>
            )}

            {phase === 2 && (
              <div className="w-full h-full p-4 sm:p-6 flex flex-col items-center justify-center bg-radial from-sky-950 via-slate-950 to-black overflow-y-auto">
                <div className="relative group max-w-md w-full">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-sky-400 via-cyan-400 to-amber-300 opacity-60 blur-md group-hover:opacity-90 transition-opacity duration-500" />
                  <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400/60 shadow-2xl bg-slate-900">
                    <img
                      src={stampedVoucherUrl || config.assetUrl}
                      alt="Pannonian Sailor 30% Discount Voucher"
                      className="w-full h-auto object-contain max-h-[50vh] sm:max-h-[55vh] mx-auto block"
                      loading="eager"
                    />
                  </div>
                </div>
                <p className="text-[11px] text-amber-300 font-bold mt-3 text-center">
                  {lang === 'bs' ? 'Vaučer sa vremenom izdavanja i važenjem 24 sata' : 'Voucher stamped with issue time & 24-hour validity'}
                </p>
              </div>
            )}

            {phase === 3 && (
              <div className="w-full h-full p-4 sm:p-6 flex flex-col items-center justify-center bg-radial from-sky-950 via-slate-950 to-black overflow-y-auto">
                <div className="relative group max-w-md w-full">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-sky-400 via-cyan-400 to-amber-300 opacity-60 blur-md group-hover:opacity-90 transition-opacity duration-500" />
                  <div className="relative rounded-2xl overflow-hidden border-2 border-sky-300/60 shadow-2xl bg-slate-900">
                    <img
                      src={config.assetUrl}
                      alt="Digital Voucher - Pannonian Sailor"
                      className="w-full h-auto object-contain max-h-[50vh] sm:max-h-[55vh] mx-auto block"
                      loading="eager"
                    />
                  </div>
                </div>
                <p className="text-[11px] text-sky-300 font-bold mt-3 text-center">
                  {lang === 'bs' ? 'Digitalni vaučer za završenu 3. fazu potrage' : 'Digital voucher for completing Phase 3 of the quest'}
                </p>
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className={`p-3.5 sm:p-4 border-t border-white/10 ${config.theme.headerBg} flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0`}>
            <div className="flex items-center gap-2 text-xs text-slate-300 order-2 sm:order-1 text-center sm:text-left">
              <span className="font-semibold text-slate-400">
                {lang === 'bs' ? 'Format datoteke:' : 'File format:'}
              </span>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white/10 text-white font-bold">
                {config.filename}
              </span>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end order-1 sm:order-2">
              {/* Download / Save Button */}
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all active:scale-95 cursor-pointer ${config.theme.btnPrimary}`}
              >
                {downloadSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-green-700" />
                    <span>{lang === 'bs' ? 'Preuzeto na telefon!' : 'Downloaded!'}</span>
                  </>
                ) : isDownloading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>{lang === 'bs' ? 'Preuzimanje...' : 'Downloading...'}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>{config.downloadLabel[lang] || config.downloadLabel.en}</span>
                  </>
                )}
              </button>

              {/* Continue Playing Button */}
              <button
                type="button"
                onClick={() => {
                  void shareQuestNativeOrCopy({
                    lang,
                    xpTotal: phase * 100,
                    level: phase + 1,
                    questsCompleted: phase * 3,
                    phaseTitle: config.badge[lang] || config.badge.en,
                  });
                }}
                className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all cursor-pointer"
                title={lang === 'bs' ? 'Podijeli' : 'Share'}
              >
                <Share2 className="w-4 h-4" />
                <span>{lang === 'bs' ? 'Podijeli' : lang === 'de' ? 'Teilen' : lang === 'tr' ? 'Paylaş' : 'Share'}</span>
              </button>

              <button
                onClick={handleContinue}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all active:scale-95 cursor-pointer ${config.theme.btnSecondary}`}
              >
                <span>{config.continueLabel[lang] || config.continueLabel.en}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PhaseCelebrationModal;

