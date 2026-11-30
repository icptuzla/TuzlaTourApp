/**
 * Simple wrapper around canvas-confetti with app‑themed colours.
 * Usage: import { launchConfetti } from '@/utils/confetti';
 */
import confetti from 'canvas-confetti';

export const launchConfetti = (options?: confetti.Options) => {
  const defaults: confetti.Options = {
    particleCount: 30,
    spread: 90,
    startVelocity: 30,
    colors: ['#3b82f6', '#fbbf24', '#ef4444'], // Tailwind: sky‑500, amber‑400, red‑500
    decay: 0.9,
    scalar: 0.9,
    origin: { x: 0.5, y: 0.5 },
  };
  confetti({ ...defaults, ...options });
};

