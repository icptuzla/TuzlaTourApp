import { Language } from '../types';

export interface QuestSharePayload {
  lang: Language;
  xpTotal: number;
  level: number;
  questsCompleted: number;
  totalQuests?: number;
  steps?: number;
  distanceMeters?: number;
  phaseTitle?: string;
}

const APP_SHARE_URL = 'https://tuzlatour.vercel.app/';

export function buildQuestShareText(payload: QuestSharePayload): string {
  const {
    lang,
    xpTotal,
    level,
    questsCompleted,
    totalQuests = 12,
    steps = 0,
    distanceMeters = 0,
    phaseTitle,
  } = payload;

  const distLabel =
    distanceMeters >= 1000
      ? `${(distanceMeters / 1000).toFixed(2)} km`
      : `${Math.round(distanceMeters)} m`;

  if (phaseTitle) {
    switch (lang) {
      case 'bs':
        return `🏆 Upravo sam završio/la fazu "${phaseTitle}" u Tuzla Quest igri! (${xpTotal} XP • Nivo ${level}) Istraži Tuzlu uz Tuzla Tour Guide:`;
      case 'de':
        return `🏆 Ich habe gerade die Phase "${phaseTitle}" bei Tuzla Quest abgeschlossen! (${xpTotal} XP • Level ${level}) Entdecke Tuzla:`;
      case 'tr':
        return `🏆 Tuzla Quest'te "${phaseTitle}" aşamasını tamamladım! (${xpTotal} XP • Seviye ${level}) Tuzla'yı keşfet:`;
      default:
        return `🏆 I just completed "${phaseTitle}" in Tuzla Quest! (${xpTotal} XP • Level ${level}) Explore Tuzla with Tuzla Tour Guide:`;
    }
  }

  switch (lang) {
    case 'bs':
      return `🏆 Moj Tuzla Quest rezultat: ${questsCompleted}/${totalQuests} lokacija otključano, ${xpTotal} XP (Nivo ${level}), ${steps.toLocaleString()} koraka (${distLabel})! Pridruži se istraživanju Tuzle:`;
    case 'de':
      return `🏆 Mein Tuzla Quest Ergebnis: ${questsCompleted}/${totalQuests} Orte freigeschaltet, ${xpTotal} XP (Level ${level}), ${steps.toLocaleString()} Schritte (${distLabel})! Entdecke Tuzla:`;
    case 'tr':
      return `🏆 Tuzla Quest sonucum: ${questsCompleted}/${totalQuests} konum açıldı, ${xpTotal} XP (Seviye ${level}), ${steps.toLocaleString()} adım (${distLabel})! Tuzla'yı keşfet:`;
    default:
      return `🏆 My Tuzla Quest results: ${questsCompleted}/${totalQuests} quests unlocked, ${xpTotal} XP (Level ${level}), ${steps.toLocaleString()} steps (${distLabel})! Explore Tuzla:`;
  }
}

export function getSocialShareLinks(payload: QuestSharePayload) {
  const text = buildQuestShareText(payload);
  const encodedText = encodeURIComponent(text);
  const encodedUrl = encodeURIComponent(APP_SHARE_URL);

  return {
    text,
    url: APP_SHARE_URL,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${text} ${APP_SHARE_URL}`)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
    x: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
  };
}

export async function shareQuestNativeOrCopy(
  payload: QuestSharePayload
): Promise<'shared' | 'copied' | 'cancelled'> {
  const text = buildQuestShareText(payload);

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: 'Tuzla Quest — Tuzla Tour Guide',
        text,
        url: APP_SHARE_URL,
      });
      return 'shared';
    } catch (err: any) {
      if (err?.name === 'AbortError') return 'cancelled';
    }
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(`${text} ${APP_SHARE_URL}`);
      return 'copied';
    }
  } catch {
    // Ignore clipboard fallback error
  }

  return 'cancelled';
}

