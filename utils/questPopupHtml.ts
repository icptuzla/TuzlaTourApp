// src/utils/questPopupHtml.ts
import { Language } from '../types';
import { POI_COLORS } from '../constants/questData';

const CATEGORY_TAGS: Record<string, Record<string, string>> = {
  culture: { bs: '🏛️ Kultura', en: '🏛️ Culture', de: '🏛️ Kultur', tr: '🏛️ Kültür' },
  history: { bs: '🏰 Historija', en: '🏰 History', de: '🏰 Geschichte', tr: '🏰 Tarih' },
  nature: { bs: '🌲 Priroda & Jezera', en: '🌲 Nature & Lakes', de: '🌲 Natur & Seen', tr: '🌲 Doğa ve Göller' },
  food: { bs: '🥞 Slatki Kutak & Gastronomija', en: '🥞 Dessert & Food Spot', de: '🥞 Dessert-Lokal', tr: '🥞 Tatlı & Yemek' },
  shopping: { bs: '🛍️ Shopping & Zabava', en: '🛍️ Shopping & Fun', de: '🛍️ Einkaufen & Spaß', tr: '🛍️ Alışveriş & Eğlence' },
  art: { bs: '🎨 Umjetnost & Galerija', en: '🎨 Fine Art Gallery', de: '🎨 Kunstgalerie', tr: '🎨 Sanat Galerisi' },
};

export const generateQuestPopupHtml = (
  loc: any,
  lang: Language,
  isUnlocked: boolean = false,
  _isQuest: boolean = true
) => {
  const markerColor = POI_COLORS[loc.id as keyof typeof POI_COLORS] || '#3b82f6';
  const previewImg = loc.Image || loc.image;
  const title = loc.name?.[lang] || loc.name?.en || loc.name?.bs || 'Tuzla POI';
  const desc = loc.description?.[lang] || loc.description?.en || loc.description?.bs || '';
  const escapedTitle = title.replace(/'/g, "\\'");
  const coords = loc.coordinates || [44.5388, 18.6750];
  const catKey = loc.category || 'culture';
  const categoryLabel = (CATEGORY_TAGS[catKey] && CATEGORY_TAGS[catKey][lang]) || (lang === 'bs' ? '📍 Znamenitost' : '📍 Landmark');
  const hasAudio = Boolean(loc.audio && String(loc.audio).trim().length > 0) || Boolean(loc.audioByLang);
  // Resolve audio path: prefer audioByLang for current language, fallback chain: lang → en → bs → audio
  const resolvedAudio: string = (loc.audioByLang?.[lang as 'bs' | 'en' | 'de']
    || loc.audioByLang?.en
    || loc.audioByLang?.bs
    || loc.audio
    || '') as string;
  const hasVideo = Boolean(loc.video);

  return `
    <div style="padding: 14px 14px 16px; font-family: 'Quicksand', -apple-system, BlinkMacSystemFont, sans-serif; background: #0f172a; color: #ffffff; border-radius: 20px; border: 1.5px solid ${markerColor}66; box-shadow: 0 20px 40px rgba(0,0,0,0.6); width: 280px; max-width: calc(100vw - 32px); box-sizing: border-box;">
      ${previewImg ? `
        <div style="position: relative; width: 100%; height: 120px; margin-bottom: 10px; border-radius: 14px; overflow: hidden; background: #1e293b;">
          <img src="${previewImg}" alt="${title}" style="width: 100%; height: 100%; object-fit: cover; display: block;" onerror="this.style.display='none'" />
          <div style="position: absolute; top: 8px; left: 8px; background: rgba(15, 23, 42, 0.85); backdrop-filter: blur(8px); padding: 3px 8px; border-radius: 9999px; font-size: 10px; font-weight: 800; color: #f8fafc; border: 1px solid rgba(255,255,255,0.15);">
            ${categoryLabel}
          </div>
          ${isUnlocked ? `
            <div style="position: absolute; top: 8px; right: 8px; background: #10b981; color: #022c22; padding: 2px 8px; border-radius: 9999px; font-size: 10px; font-weight: 900; letter-spacing: 0.05em; text-transform: uppercase;">
              ✓ ${lang === 'bs' ? 'Otkriveno' : 'Unlocked'}
            </div>
          ` : ''}
        </div>
      ` : ''}

      <div style="display: flex; align-items: baseline; justify-content: space-between; gap: 8px;">
        <h3 style="margin: 0; font-size: 16px; font-weight: 900; color: ${markerColor}; line-height: 1.25; letter-spacing: -0.01em;">
          ${title}
        </h3>
      </div>

      <p style="font-size: 12px; margin: 8px 0 12px; color: #cbd5e1; line-height: 1.45; font-weight: 500;">
        ${desc}
      </p>

      <!-- Action Buttons Grid: Audio, Navigation, and QR Scanner -->
      <div style="display: grid; grid-template-columns: ${hasAudio ? '1fr 1fr' : '1fr'}; gap: 6px; width: 100%;">
        ${hasAudio ? `
          <button onclick="window.playPoiAudio && window.playPoiAudio('${loc.id}', '${escapedTitle}', '${resolvedAudio}')" style="min-height: 38px; height: 38px; padding: 0 6px; background: linear-gradient(135deg, #2563eb, #1d4ed8); color: #ffffff; border: none; border-radius: 12px; font-weight: 900; font-family: 'Quicksand', sans-serif; cursor: pointer; text-transform: uppercase; font-size: 11px; letter-spacing: 0.02em; display: flex; align-items: center; justify-content: center; gap: 4px; box-shadow: 0 4px 12px rgba(37,99,235,0.35); box-sizing: border-box; white-space: nowrap;">
            🎧 Audio
          </button>
        ` : ''}

        <button onclick="window.startNavigationFromPopup && window.startNavigationFromPopup('${escapedTitle}', ${coords[0]}, ${coords[1]})" style="${hasAudio ? '' : 'grid-column: span 1;'} min-height: 38px; height: 38px; padding: 0 6px; background: #1e293b; color: #f1f5f9; border: 1px solid #334155; border-radius: 12px; font-weight: 900; font-family: 'Quicksand', sans-serif; cursor: pointer; text-transform: uppercase; font-size: 11px; letter-spacing: 0.02em; display: flex; align-items: center; justify-content: center; gap: 4px; box-sizing: border-box; white-space: nowrap;">
          🚗 ${lang === 'bs' ? 'Navigacija' : lang === 'de' ? 'Route' : lang === 'tr' ? 'Navigasyon' : 'Navigate'}
        </button>

        <button onclick="window.openQrScannerFromPopup && window.openQrScannerFromPopup('${loc.id}')" style="grid-column: ${hasAudio ? 'span 2' : 'span 1'}; min-height: 40px; height: 40px; padding: 0 6px; background: linear-gradient(135deg, #0f172a, #1e293b); color: #fbbf24; border: 1.5px solid #fbbf24; border-radius: 12px; font-weight: 900; font-family: 'Quicksand', sans-serif; cursor: pointer; text-transform: uppercase; font-size: 12px; letter-spacing: 0.02em; display: flex; align-items: center; justify-content: center; gap: 6px; box-shadow: 0 0 12px rgba(251,191,36,0.25); box-sizing: border-box; white-space: nowrap;">
          📷 ${lang === 'bs' ? 'Skeniraj QR Kod' : lang === 'de' ? 'QR Scannen' : lang === 'tr' ? 'QR Tara' : 'Scan QR Code'}
        </button>
      </div>

      <!-- Optional Media & Interactive Buttons -->
      ${hasVideo ? `
        <button onclick="window.playQuestVideo && window.playQuestVideo('${loc.video}', '${escapedTitle}')" style="width: 100%; min-height: 34px; margin-top: 6px; padding: 8px; background: rgba(168, 85, 247, 0.2); color: #c084fc; border: 1px solid rgba(168, 85, 247, 0.4); border-radius: 10px; font-weight: 800; font-family: 'Quicksand', sans-serif; cursor: pointer; text-transform: uppercase; font-size: 10px; display: flex; align-items: center; justify-content: center; gap: 4px; box-sizing: border-box;">
          🎬 ${lang === 'bs' ? 'Pogledaj Video' : 'Watch Video'}
        </button>
      ` : ''}

      ${(loc.id === 'tvrtko_park' || loc.id === 'tvrtko') && isUnlocked ? `
        <button onclick="window.openTvrtkoScratch && window.openTvrtkoScratch()" style="width: 100%; min-height: 34px; margin-top: 6px; padding: 8px; background: rgba(245, 158, 11, 0.25); color: #fbbf24; border: 1.5px solid rgba(251, 191, 36, 0.6); border-radius: 10px; font-weight: 900; font-family: 'Quicksand', sans-serif; cursor: pointer; text-transform: uppercase; font-size: 10px; display: flex; align-items: center; justify-content: center; gap: 4px; box-sizing: border-box;">
          🪙 ${lang === 'bs' ? 'Otvori Scratch Karticu' : 'Scratch For Reward'}
        </button>
      ` : ''}
    </div>
  `;
};

export const generateHotelPopupHtml = (hotel: any, lang: Language, hotelId: string) => {
  return `
    <div style="padding: 16px; font-family: 'Quicksand', -apple-system, BlinkMacSystemFont, sans-serif; background: #0f172a; color: white; border-radius: 20px; border: 1.5px solid #3b82f644; box-shadow: 0 20px 40px rgba(0,0,0,0.6); width: 260px; box-sizing: border-box;">
      <h3 style="margin: 0; font-size: 16px; font-weight: 900; color: #60a5fa;">${hotel.name}</h3>
      <p style="font-size: 12px; margin: 8px 0; color: #94a3b8; line-height: 1.45;">${hotel.description?.[lang] || hotel.description?.bs || hotel.description?.en || ''}</p>
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
         <span style="font-size: 11px; color: #fbbf24; font-weight: 900; background: rgba(251,191,36,0.15); padding: 3px 8px; border-radius: 8px;">⭐ ${hotel.rating}</span>
         <span style="font-size: 10px; color: #60a5fa; font-weight: bold; text-transform: uppercase; background: rgba(59,130,246,0.1); padding: 3px 8px; border-radius: 8px;">🏨 Hotel</span>
      </div>
      <button onclick="window.setGlobalMapNavTarget ? window.setGlobalMapNavTarget('${hotelId}') : (window.startNavigationFromPopup && window.startNavigationFromPopup('${hotel.name.replace(/'/g, "\\'")}', ${hotel.latitude}, ${hotel.longitude}))" style="width: 100%; padding: 10px; background: #2563eb; color: white; border: none; border-radius: 12px; font-weight: 900; font-family: 'Quicksand', sans-serif; cursor: pointer; text-transform: uppercase; font-size: 11px;">
        ${lang === 'bs' ? 'Započni GPS Navigaciju' : 'Start GPS Navigation'}
      </button>
    </div>
  `;
};
