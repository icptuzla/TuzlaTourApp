import React, { useState, useEffect, useRef, useMemo } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { globalPMTilesProtocol, ensureTuzlaOfflineMapDownloaded } from '../utils/pmtilesProtocol.ts';
import { OFFLINE_STYLE_SPEC } from '../utils/offlineMapStyle.ts';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation, Info, X, Layers, Check, Play, Map as MapIcon, Footprints, Bell } from 'lucide-react';
import { AppFeatures } from '../utils/platform.ts';
import { Language } from '../types.ts';
import { TUZLA_CENTER, LOCATIONS } from '../constants.tsx';
import { QUEST_POI_THUMBNAILS } from '../constants/questThumbnails';
export { QUEST_POI_THUMBNAILS };
import { useGeolocationWatcher } from '../hooks/useGeolocationWatcher.ts';
import { useQuestStepCounter } from '../hooks/useQuestStepCounter.ts';
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { getDistance } from '../utils/geoUtils.ts';
import { AdaptiveLowPassFilter } from '../utils/arProjection'; // PRO FIX: Import centralized filter
import { QUEST_TARGETS, POI_COLORS, PHASE_1_POIS, PHASE_2_POIS, PHASE_3_POIS, GRAND_FINALE_POIS, QUEST_GAME_RULES, isPoiRewardUnlocked } from '../constants/questData.ts';
const QrScannerModal = React.lazy(() =>
  import('./QrScannerModal.tsx').then((module) => ({ default: module.QrScannerModal }))
);
import QuestIllustratedMap from './QuestIllustratedMap.tsx';
import QuestCompassPanel from './QuestCompassPanel.tsx';
import { useAudioGuide } from '../contexts/AudioGuideContext.tsx';
import { getGeoapifyRoutingKey, getGeoapifyGeneralKey } from '../utils/geoapifyKeys';
import { setupPoiMarkerLayers } from '../utils/mapPoiLayers.ts';
import { generateQuestPopupHtml } from '../utils/questPopupHtml.ts';
import { useGlobalApp } from '../contexts/GlobalAppContext.tsx';
import { getQuestProximityNotification } from '../constants/questNotificationTemplates.ts';
import { isWithinQuestProximity } from '../utils/questProximity.ts';
import { OnlineVideoPlayer } from './OnlineVideoPlayer.tsx';
import { QuestStepCounterModal } from './QuestStepCounterModal.tsx';
export interface MapQuestViewProps {
  lang: Language; features: AppFeatures; unlockedRewards: string[];
  onRewardFound: (id: string, qrPayload: string, position: { lat: number; lon: number } | null) => Promise<{ ok: boolean; code?: string; xp_awarded?: number; xp_total?: number; level?: number }>;
  navigationTarget?: any | null; onClearNavigation?: () => void; initialOpenScanner?: boolean; onScannerRequestHandled?: () => void;
}

const QUEST_TARGET_COORDS: Record<string, { lat: number; lon: number }> = {
  trg_slobode: { lat: 44.5395175, lon: 18.6749037 },
  stara_cesma: { lat: 44.538982, lon: 18.675580 },
  salt_square: { lat: 44.5382182, lon: 18.6759398 },
  palacinkara: { lat: 44.5383762, lon: 18.6775339 },
  slana_banja: { lat: 44.536961, lon: 18.687983 },
  panonika: { lat: 44.539076, lon: 18.679488 },
  slapovi: { lat: 44.5404243, lon: 18.6819408 },
  kapija: { lat: 44.53863, lon: 18.676805 },
  atelje_ismet: { lat: 44.5371465, lon: 18.6810454 },
  bingo_city_centar: { lat: 44.532177, lon: 18.651743 },
  mesa_selimovic: { lat: 44.5370993, lon: 18.6781216 },
  tvrtko_park: { lat: 44.5380826, lon: 18.6783327 },
};


export const preloadPoiMarkerImages = async (mapInstance: maplibregl.Map) => {
  if (!mapInstance) return;
  await setupPoiMarkerLayers(mapInstance);
  for (const [id, url] of Object.entries(QUEST_POI_THUMBNAILS)) {
    try {
      if (mapInstance.hasImage(id)) continue;
      const res = await mapInstance.loadImage(url);
      if (res?.data && !mapInstance.hasImage(id)) {
        mapInstance.addImage(id, res.data);
      }
    } catch (_) { }
  }
};

export const handlePoiMarkerMissingImage = async (mapInstance: maplibregl.Map, id: string) => {
  if (!mapInstance || mapInstance.hasImage(id)) return;
  const url = QUEST_POI_THUMBNAILS[id] || (id.endsWith('.webp') ? `/assets/Gallery/QuestQRLocations/QuestQR/${id}` : `/assets/Gallery/QuestQRLocations/QuestQR/${id}.webp`);
  try {
    const res = await mapInstance.loadImage(url);
    if (res?.data && !mapInstance.hasImage(id)) {
      mapInstance.addImage(id, res.data);
    }
  } catch (_) { }
};


const QUEST_NOTIFICATION_MESSAGES: Record<Language, { denied: string; unavailable: string; failed: string }> = {
  en: {
    denied: 'Proximity notifications are disabled. Allow notifications in your device settings.',
    unavailable: 'Proximity notifications are unavailable on this device or browser.',
    failed: 'Could not display the proximity notification for this location.',
  },
  bs: {
    denied: 'Obavijesti za blizinu su isključene. Dozvolite obavijesti u postavkama uređaja.',
    unavailable: 'Obavijesti za blizinu nisu dostupne na ovom uređaju ili pregledniku.',
    failed: 'Nije moguće prikazati obavijest za ovu lokaciju.',
  },
  de: {
    denied: 'Nähe-Benachrichtigungen sind deaktiviert. Erlauben Sie Benachrichtigungen in den Geräteeinstellungen.',
    unavailable: 'Nähe-Benachrichtigungen sind auf diesem Gerät oder in diesem Browser nicht verfügbar.',
    failed: 'Die Nähe-Benachrichtigung für diesen Ort konnte nicht angezeigt werden.',
  },
  tr: {
    denied: 'Yakınlık bildirimleri kapalı. Cihaz ayarlarından bildirimlere izin verin.',
    unavailable: 'Yakınlık bildirimleri bu cihazda veya tarayıcıda kullanılamıyor.',
    failed: 'Bu konum için yakınlık bildirimi gösterilemedi.',
  },
};

const notifiedQuestTargetIds = new Set<string>();

const getStableNotificationId = (poiId: string): number => {
  let hash = 0;
  for (let i = 0; i < poiId.length; i++) {
    hash = (hash * 31 + poiId.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % 2147483647 || 1;
};

const GEOAPIFY_API_KEY = getGeoapifyGeneralKey();
const VITE_PROTOMAPS_CARTO_API = '78417d24f3c5d515';
export const GEOAPIFY_MAPTILER_3D = `https://maps.geoapify.com/v1/styles/maptiler-3d/style.json?apiKey=${GEOAPIFY_API_KEY}`;
export const CARTO_VOYAGER_STYLE = `https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json?apiKey=${VITE_PROTOMAPS_CARTO_API}`;
export const OFFLINE_STYLE = '/maps/offline-vector-style.json';

const MAP_LAYER_OPTIONS = [
  { id: 'geoapify', name: { bs: 'Geoapify 3D (Primarna)', en: 'Geoapify 3D (Primary)' }, url: GEOAPIFY_MAPTILER_3D },
  { id: 'voyager', name: { bs: 'CARTO Voyager (Rezervna)', en: 'CARTO Voyager (Fallback)' }, url: CARTO_VOYAGER_STYLE },
  { id: 'offline', name: { bs: 'Lokalna PMTiles 3D (Offline)', en: 'Local PMTiles 3D (Offline)' }, url: OFFLINE_STYLE },
];

const MapQuestView: React.FC<MapQuestViewProps> = ({ lang, features, unlockedRewards, onRewardFound, navigationTarget, onClearNavigation, initialOpenScanner = false, onScannerRequestHandled }) => {
  const { setIsTvrtkoScratchOpen } = useGlobalApp();
  const { playNarration, currentNarration, isPlaying, pauseNarration } = useAudioGuide();
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [activeStyle, setActiveStyle] = useState<string>(GEOAPIFY_MAPTILER_3D);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const userLocationRef = useRef<[number, number] | null>(null);
  const [isScannerOpen, setIsScannerOpen] = useState(initialOpenScanner);

  useEffect(() => {
    if (!initialOpenScanner) return;
    setIsScannerOpen(true);
    onScannerRequestHandled?.();
  }, [initialOpenScanner, onScannerRequestHandled]);
  const [selectedNavTarget, setSelectedNavTarget] = useState<{ name: string; lat: number; lon: number } | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const [playingQuestVideo, setPlayingQuestVideo] = useState<{ url: string; title: string } | null>(null);
  const [showLayerMenu, setShowLayerMenu] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showIllustratedMap, setShowIllustratedMap] = useState(false);
  const [showStepCounter, setShowStepCounter] = useState(false);
  const [proximityNotice, setProximityNotice] = useState<string | null>(null);
  const [proximityNotificationsEnabled, setProximityNotificationsEnabled] = useState(() => {
    try { return localStorage.getItem('tuzla.quest.proximity-notifications') === 'true'; } catch { return false; }
  });
  const proximityNoticeTimerRef = useRef<number | null>(null);

  const showProximityNotice = (message: string) => {
    setProximityNotice(message);
    if (proximityNoticeTimerRef.current !== null) {
      window.clearTimeout(proximityNoticeTimerRef.current);
    }
    proximityNoticeTimerRef.current = window.setTimeout(() => {
      setProximityNotice(null);
      proximityNoticeTimerRef.current = null;
    }, 5500);
  };

  useEffect(() => {
    return () => {
      if (proximityNoticeTimerRef.current !== null) {
        window.clearTimeout(proximityNoticeTimerRef.current);
      }
    };
  }, []);

  const getNotificationPermission = async (): Promise<'granted' | 'denied' | 'unavailable'> => {
    try {
      if (Capacitor.isNativePlatform()) {
        const permission = await LocalNotifications.checkPermissions();
        return permission.display === 'granted' ? 'granted' : 'denied';
      }
      if (typeof window === 'undefined' || !('Notification' in window)) return 'unavailable';
      return Notification.permission === 'granted' ? 'granted' : 'denied';
    } catch {
      return 'unavailable';
    }
  };

  const handleToggleProximityNotifications = async () => {
    if (proximityNotificationsEnabled) {
      setProximityNotificationsEnabled(false);
      try { localStorage.setItem('tuzla.quest.proximity-notifications', 'false'); } catch { }
      return;
    }

    try {
      let granted = false;
      if (Capacitor.isNativePlatform()) {
        let permission = await LocalNotifications.checkPermissions();
        if (permission.display === 'prompt' || permission.display === 'prompt-with-rationale') {
          permission = await LocalNotifications.requestPermissions();
        }
        granted = permission.display === 'granted';
      } else if (typeof window !== 'undefined' && 'Notification' in window) {
        const permission = Notification.permission === 'default'
          ? await Notification.requestPermission()
          : Notification.permission;
        granted = permission === 'granted';
      }

      if (granted) {
        setProximityNotificationsEnabled(true);
        try { localStorage.setItem('tuzla.quest.proximity-notifications', 'true'); } catch { }
      } else {
        showProximityNotice(QUEST_NOTIFICATION_MESSAGES[lang]?.denied || QUEST_NOTIFICATION_MESSAGES.en.denied);
      }
    } catch {
      showProximityNotice(QUEST_NOTIFICATION_MESSAGES[lang]?.unavailable || QUEST_NOTIFICATION_MESSAGES.en.unavailable);
    }
  };

  const isPhase1Done = PHASE_1_POIS.every(id => isPoiRewardUnlocked(id, unlockedRewards));
  const isPhase2Done = isPhase1Done && PHASE_2_POIS.every(id => isPoiRewardUnlocked(id, unlockedRewards));
  const isPhase3Done = isPhase2Done && PHASE_3_POIS.every(id => isPoiRewardUnlocked(id, unlockedRewards));
  const isGrandFinaleDone = isPhase3Done && GRAND_FINALE_POIS.every(id => isPoiRewardUnlocked(id, unlockedRewards));
  const currentPhase = !isPhase1Done ? 1 : !isPhase2Done ? 2 : !isPhase3Done ? 3 : 4;

  const getNextUncompletedPoi = (rewards: string[]) => {
    for (const id of PHASE_1_POIS) {
      if (!isPoiRewardUnlocked(id, rewards)) return id;
    }
    for (const id of PHASE_2_POIS) {
      if (!isPoiRewardUnlocked(id, rewards)) return id;
    }
    for (const id of PHASE_3_POIS) {
      if (!isPoiRewardUnlocked(id, rewards)) return id;
    }
    for (const id of GRAND_FINALE_POIS) {
      if (!isPoiRewardUnlocked(id, rewards)) return id;
    }
    return null;
  };

  const [activeTargetId, setActiveTargetId] = useState<string | null>(() => getNextUncompletedPoi(unlockedRewards));

  useEffect(() => {
    if (isGrandFinaleDone) {
      setActiveTargetId(null);
    } else if (!activeTargetId || isPoiRewardUnlocked(activeTargetId, unlockedRewards)) {
      setActiveTargetId(getNextUncompletedPoi(unlockedRewards));
    }
  }, [activeTargetId, isGrandFinaleDone, unlockedRewards]);

  const handleStartNavigation = (name: string, lat: number, lon: number) => {
    setSelectedNavTarget({ name, lat, lon });
    setIsNavigating(true);
    if (map.current && userLocationRef.current) {
      map.current.flyTo({
        center: [userLocationRef.current[0], userLocationRef.current[1]],
        zoom: activeStyle === OFFLINE_STYLE ? 15 : 17.5,
        pitch: 60,
        bearing: -15,
        duration: 2000
      });
    }
  };

  useEffect(() => {
    if (!navigationTarget || !Number.isFinite(navigationTarget.lat) || !Number.isFinite(navigationTarget.lon)) return;
    const matched = QUEST_TARGETS.find(
      t => t.id === navigationTarget.name || t.name.bs === navigationTarget.name || t.name.en === navigationTarget.name
    );
    if (matched) {
      setActiveTargetId(matched.id);
    }
    handleStartNavigation(navigationTarget.name, navigationTarget.lat, navigationTarget.lon);
    if (map.current) {
      map.current.flyTo({
        center: [navigationTarget.lon, navigationTarget.lat],
        zoom: activeStyle === OFFLINE_STYLE ? 15 : 17.5,
        pitch: 60,
        bearing: -15,
        duration: 2500
      });
    }
    onClearNavigation?.();
  }, [navigationTarget]);

  const markersRef = useRef<{ [key: string]: maplibregl.Marker }>({});
  const userMarkerRef = useRef<maplibregl.Marker | null>(null);
  const gpsFilterRef = useRef(new AdaptiveLowPassFilter()); // PRO FIX: Instantiate filter

  useEffect(() => {
    (window as any).startNavigationFromPopup = (name: string, lat: number, lon: number) => {
      // Close any open popups to declutter the screen
      const popups = document.getElementsByClassName('maplibregl-popup');
      for (let i = 0; i < popups.length; i++) {
        (popups[i] as HTMLElement).remove();
      }
      handleStartNavigation(name, lat, lon);
    };
    (window as any).playQuestVideo = (videoUrl: string, title?: string) => {
      setPlayingQuestVideo({ url: videoUrl, title: title || (lang === 'bs' ? 'Cinematic Video' : 'Cinematic Video') });
    };
    (window as any).playPoiAudio = (poiId: string, poiTitle: string, audioUrl?: string) => {
      const target = QUEST_TARGETS.find(t => t.id === poiId);
      const audioSrc = audioUrl || target?.audio;
      if (!audioSrc) return;
      if (currentNarration?.id === poiId && isPlaying) {
        pauseNarration();
        return;
      }
      playNarration({
        id: poiId,
        title: poiTitle,
        text: '',
        lang,
        audioSrc
      });
    };
    (window as any).openQrScannerFromPopup = (poiId?: string) => {
      const popups = document.getElementsByClassName('maplibregl-popup');
      for (let i = 0; i < popups.length; i++) {
        (popups[i] as HTMLElement).remove();
      }
      setIsScannerOpen(true);
    };
    (window as any).openTvrtkoScratch = () => {
      const popups = document.getElementsByClassName('maplibregl-popup');
      for (let i = 0; i < popups.length; i++) {
        (popups[i] as HTMLElement).remove();
      }
      setIsTvrtkoScratchOpen(true);
    };
    return () => {
      delete (window as any).startNavigationFromPopup;
      delete (window as any).playQuestVideo;
      delete (window as any).playPoiAudio;
      delete (window as any).openQrScannerFromPopup;
      delete (window as any).openTvrtkoScratch;
    };
  }, [activeStyle, lang, currentNarration, isPlaying, playNarration, pauseNarration, isNavigating]);

  useEffect(() => {
    globalPMTilesProtocol.init();
    ensureTuzlaOfflineMapDownloaded().catch((err) => console.warn('Offline cache init:', err));
  }, []);

  const applyGeoapifyPaintOverrides = (mapInstance: maplibregl.Map) => {
    const safeSet = (layerId: string, prop: string, value: any) => {
      try { if (mapInstance.getLayer(layerId)) mapInstance.setPaintProperty(layerId, prop, value); } catch (_) { }
    };
    safeSet('background', 'background-color', '#ebf0d2');
    safeSet('landuse-residential', 'fill-color', '#d5c2a7');
    safeSet('landcover_grass', 'fill-color', '#91e147');
    safeSet('park', 'fill-color', 'rgba(163, 219, 65, 0.82)');
    safeSet('landcover_wood', 'fill-color', '#95b959');
    safeSet('road_path', 'line-color', '#acacacff');
    safeSet('road_minor', 'line-color', '#ffffff');
    safeSet('road_trunk_primary', 'line-color', '#f4ca61');
    safeSet('road_secondary_tertiary', 'line-color', '#fcfb8f');
    safeSet('building-3d', 'fill-extrusion-color', '#e9edf6');
  };

  useEffect(() => {
    if (!mapContainer.current || map.current) return;
    const initialStyle = navigator.onLine ? GEOAPIFY_MAPTILER_3D : OFFLINE_STYLE_SPEC;
    const mapInstance = new maplibregl.Map({
      container: mapContainer.current, style: initialStyle, center: [TUZLA_CENTER[1], TUZLA_CENTER[0]],
      zoom: 15.5, pitch: 55, bearing: -15, dragRotate: true, pitchWithRotate: true, touchPitch: true, touchZoomRotate: true, attributionControl: false,
    });
    map.current = mapInstance;
    mapInstance.on('load', () => {
      setIsLoaded(true);
      preloadPoiMarkerImages(mapInstance);
      mapInstance.on('styleimagemissing', (e: any) => handlePoiMarkerMissingImage(mapInstance, e.id));
      mapInstance.dragRotate.enable(); mapInstance.touchPitch.enable(); mapInstance.touchZoomRotate.enable();
      if (mapInstance.getStyle().name?.toLowerCase().includes('maptiler') || (mapInstance as any)._requestedStyleURL?.includes('geoapify')) applyGeoapifyPaintOverrides(mapInstance);
      mapInstance.addControl(new maplibregl.NavigationControl({ showCompass: true, visualizePitch: true }), 'bottom-right');
      if (initialStyle === OFFLINE_STYLE_SPEC) {
        mapInstance.setMaxZoom(16);
        if (mapInstance.getZoom() > 16) mapInstance.setZoom(16);
      }
    });
    mapInstance.on('styledata', () => {
      if (map.current) {
        const styleName = map.current.getStyle()?.name?.toLowerCase() || '';
        const reqUrl = (map.current as any)._requestedStyleURL || '';
        if (styleName.includes('maptiler') || reqUrl.includes('geoapify')) {
          applyGeoapifyPaintOverrides(map.current);
        }
      }
    });
    mapInstance.on('error', async (e) => {
      const msg = e.error?.message || '';
      console.warn('🗺️ Map style notice:', msg);
      if (!navigator.onLine && !isOfflineMode) {
        setIsOfflineMode(true);
        setActiveStyle(OFFLINE_STYLE);
        mapInstance.setMaxZoom(16);
        if (mapInstance.getZoom() > 16) mapInstance.setZoom(16);
        mapInstance.setStyle(OFFLINE_STYLE_SPEC);
        mapInstance.once('style.load', () => {
          setupPoiMarkerLayers(mapInstance);
        });
        ensureTuzlaOfflineMapDownloaded().catch(() => { });
      }
    });
    return () => { mapInstance.remove(); map.current = null; };
  }, []);

  const handleSwitchLayer = (styleUrl: string) => {
    if (!map.current || activeStyle === styleUrl) {
      setShowLayerMenu(false);
      return;
    }

    setActiveStyle(styleUrl);
    if (styleUrl === OFFLINE_STYLE) {
      setIsOfflineMode(true);
      map.current.setMaxZoom(16);
      if (map.current.getZoom() > 16) map.current.setZoom(16);
      map.current.setStyle(OFFLINE_STYLE_SPEC);
      ensureTuzlaOfflineMapDownloaded().catch(() => { });
    } else {
      setIsOfflineMode(false);
      map.current.setMaxZoom(20);
      map.current.setStyle(styleUrl);
    }
    map.current.once('style.load', () => {
      setIsLoaded(true);
      if (map.current) preloadPoiMarkerImages(map.current);
      if (isNavigating && selectedNavTarget) {
        const start = userLocationRef.current || [TUZLA_CENTER[1], TUZLA_CENTER[0]];
        calculateRoute(start, selectedNavTarget);
      }
    });
    setShowLayerMenu(false);
  };

  useEffect(() => {
    if (!map.current || !isLoaded) return;
    Object.values(markersRef.current).forEach((m) => m.remove());
    markersRef.current = {};
    const visibleTargets = QUEST_TARGETS.filter((target) => {
      if (currentPhase === 1) return PHASE_1_POIS.includes(target.id);
      if (currentPhase === 2) return PHASE_1_POIS.includes(target.id) || PHASE_2_POIS.includes(target.id);
      if (currentPhase === 3) return PHASE_1_POIS.includes(target.id) || PHASE_2_POIS.includes(target.id) || PHASE_3_POIS.includes(target.id);
      return true;
    });
    visibleTargets.forEach((target) => {
      const isUnlocked = unlockedRewards.includes(target.id);
      const matchedLoc = LOCATIONS.find((l) => l.id === target.id || l.id.toLowerCase() === target.id.toLowerCase() || l.name.bs.toLowerCase().includes(target.name.bs.toLowerCase()) || l.name.en.toLowerCase().includes(target.name.en.toLowerCase()));
      const coords = QUEST_TARGET_COORDS[target.id] || (matchedLoc ? { lat: matchedLoc.coordinates[0], lon: matchedLoc.coordinates[1] } : null);
      if (!coords) return;
      const title = target.name[lang] || target.name.en || target.name.bs;
      const imageUrl = target.Image || matchedLoc?.image || '/assets/Gallery/QuestQRLocations/trgslobode.webp';
      const customPoiColor = '#F5C451'; // Warm gold keeps every POI distinct from the live user marker.
      const poiThumb = QUEST_POI_THUMBNAILS[target.id] || imageUrl;
      const el = document.createElement('div');
      el.className = 'quest-target-marker select-none cursor-pointer';
      el.style.width = '42px';
      el.style.height = '42px';
      el.style.display = 'flex';
      el.style.alignItems = 'center';
      el.style.justifyContent = 'center';

      el.innerHTML = `<div class="relative flex items-center justify-center group" title="${title}"><div class="w-10 h-10 rounded-2xl overflow-hidden flex items-center justify-center shadow-2xl border-[3px] relative transition-transform duration-200 hover:scale-110 active:scale-95" style="background-color: #0f172a; border-color: ${customPoiColor}; box-shadow: 0 0 0 2px #0f172a, 0 0 12px ${customPoiColor};"><img src="${poiThumb}" alt="${title}" class="w-8 h-8 rounded-xl object-cover pointer-events-none" onerror="this.style.display='none'" /><span class="absolute top-0.5 right-0.5 text-[9px] leading-none font-black drop-shadow pointer-events-none px-1 rounded-full ${isUnlocked ? 'bg-amber-400 text-black' : 'bg-slate-900/80 text-white'}">${isUnlocked ? '★' : '🔒'}</span></div><div class="absolute -bottom-1 w-2.5 h-2.5 rotate-45 rounded-sm pointer-events-none" style="background-color: ${customPoiColor};"></div></div>`;

      el.addEventListener('click', () => {
        setActiveTargetId(target.id);
      });

      const popupHtml = generateQuestPopupHtml(
        {
          id: target.id,
          name: target.name,
          description: target.description,
          Image: imageUrl,
          audio: target.audio,
          audioByLang: target.audioByLang,
          video: target.video,
          coordinates: [coords.lat, coords.lon],
          category: target.category || matchedLoc?.category,
        },
        lang,
        isUnlocked,
        true
      );

      const popup = new maplibregl.Popup({
        anchor: 'bottom',
        offset: [0, -10],
        maxWidth: '300px',
        closeButton: true,
        closeOnClick: true,
        className: 'quest-poi-map-popup',
      }).setHTML(popupHtml);

      popup.on('open', () => {
        if (map.current) {
          const mapHeight = map.current.getContainer().clientHeight;
          map.current.easeTo({
            center: [coords.lon, coords.lat],
            offset: [0, Math.max(0, mapHeight / 2 - 45)],
            duration: 400,
          });
        }
      });

      const marker = new maplibregl.Marker(el)
        .setLngLat([coords.lon, coords.lat])
        .setPopup(popup)
        .addTo(map.current!);
      markersRef.current[target.id] = marker;
    });
    return () => { Object.values(markersRef.current).forEach((m) => m.remove()); markersRef.current = {}; };
  }, [isLoaded, unlockedRewards, lang, currentPhase]);

  const clearRoute = () => {
    if (map.current) {
      try {
        if (map.current.getLayer('route-layer')) map.current.removeLayer('route-layer');
        if (map.current.getLayer('route-layer-casing')) map.current.removeLayer('route-layer-casing');
        if (map.current.getSource('route-source')) map.current.removeSource('route-source');
      } catch (err) { console.warn('Error clearing route layers:', err); }
    }
  };

  const drawRouteOnMap = (geojsonData: any) => {
    if (!map.current) return;
    try {
      const source = map.current.getSource('route-source') as maplibregl.GeoJSONSource | undefined;
      if (source) {
        source.setData(geojsonData);
      } else {
        map.current.addSource('route-source', { type: 'geojson', data: geojsonData });
      }

      if (!map.current.getLayer('route-layer-casing')) {
        map.current.addLayer({
          id: 'route-layer-casing',
          type: 'line',
          source: 'route-source',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: { 'line-color': '#581c87', 'line-width': 10, 'line-opacity': 0.75 }
        });
      }

      if (!map.current.getLayer('route-layer')) {
        map.current.addLayer({
          id: 'route-layer',
          type: 'line',
          source: 'route-source',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: { 'line-color': '#a855f7', 'line-width': 6, 'line-opacity': 0.98 }
        });
      }
    } catch (err) {
      console.warn('Error drawing route on map:', err);
    }
  };

  const calculateRoute = async (startLoc: [number, number], target: { name: string; lat: number; lon: number }) => {
    if (!map.current || !isLoaded) return;

    const startLng = startLoc[0];
    const startLat = startLoc[1];
    const distMeters = getDistance(startLat, startLng, target.lat, target.lon);

    // Guaranteed direct fallback route line so purple navigation line is NEVER missing
    const fallbackGeoJson = {
      type: 'FeatureCollection',
      features: [{
        type: 'Feature',
        properties: { distance: distMeters, time: distMeters / 1.4 },
        geometry: {
          type: 'LineString',
          coordinates: [
            [startLng, startLat],
            [target.lon, target.lat]
          ]
        }
      }]
    };

    try {
      // If distance is reasonable (< 80km), fetch actual pedestrian walking streets
      if (distMeters < 80000) {
        const apiKey = getGeoapifyRoutingKey();
        const url = `https://api.geoapify.com/v1/routing?waypoints=${startLat},${startLng}|${target.lat},${target.lon}&mode=walk&details=instruction_details,elevation&apiKey=${apiKey}`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          if (data && data.features && data.features.length > 0) {
            drawRouteOnMap(data);
            if (map.current) {
              map.current.flyTo({
                center: [startLng, startLat],
                zoom: activeStyle === OFFLINE_STYLE ? 15 : 17.5,
                pitch: 60,
                bearing: -15,
                duration: 2000
              });
            }
            return;
          }
        }
      }
      throw new Error('Fallback direct line required');
    } catch (error) {
      console.warn('Geoapify route fallback triggered, drawing direct navigation purple line:', error);
      drawRouteOnMap(fallbackGeoJson);
      if (map.current) {
        map.current.flyTo({
          center: [startLng, startLat],
          zoom: activeStyle === OFFLINE_STYLE ? 15 : 17.5,
          pitch: 60,
          bearing: -15,
          duration: 2000
        });
      }
    }
  };

  useEffect(() => {
    if (isNavigating && selectedNavTarget && isLoaded) {
      const start = userLocationRef.current || [TUZLA_CENTER[1], TUZLA_CENTER[0]];
      calculateRoute(start, selectedNavTarget);
    } else {
      clearRoute();
    }
  }, [isNavigating, selectedNavTarget, isLoaded]);

  const { position: rawGeoPosition } = useGeolocationWatcher({
    requestPermission: true,
    onError: (err) => console.error("MapQuest Geolocation Error:", err),
  });

  const {
    isEnabled: isStepCounterEnabled,
    toggleEnabled: toggleStepCounter,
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
    stepBonusXp,
    resetSteps,
  } = useQuestStepCounter({
    currentPhase,
    geoPosition: rawGeoPosition,
  });

  const hasFlownToUserRef = useRef<boolean>(false);

  // User Marker Update driven by single geolocation watcher stream
  useEffect(() => {
    if (!rawGeoPosition) return;

    const rawLat = rawGeoPosition.lat;
    const rawLng = rawGeoPosition.lng;

    let targetLat = null; let targetLng = null;
    if (selectedNavTarget) { targetLat = selectedNavTarget.lat; targetLng = selectedNavTarget.lon; }
    else {
      const lockedPoints = LOCATIONS.filter(l => !unlockedRewards.includes(l.id) && l.category !== 'hotel' && l.category !== 'food' && l.category !== 'shop');
      if (lockedPoints.length > 0) {
        let closest = lockedPoints[0];
        let minDist = getDistance(rawLat, rawLng, closest.coordinates[0], closest.coordinates[1]);
        lockedPoints.forEach(p => { const d = getDistance(rawLat, rawLng, p.coordinates[0], p.coordinates[1]); if (d < minDist) { minDist = d; closest = p; } });
        targetLat = closest.coordinates[0]; targetLng = closest.coordinates[1];
      }
    }

    let distance = Infinity;
    if (targetLat !== null && targetLng !== null) {
      distance = getDistance(rawLat, rawLng, targetLat, targetLng);
    }

    const smoothed = gpsFilterRef.current.update(rawLat, rawLng, distance);
    const latitude = smoothed.lat;
    const longitude = smoothed.lng ?? rawLng;

    setUserLocation([latitude, longitude]);
    userLocationRef.current = [longitude, latitude];

    if (map.current && isLoaded) {
      if (!userMarkerRef.current) {
        const el = document.createElement('div');
        el.className = 'user-gps-marker';
        el.innerHTML = `<div class="relative flex h-9 w-9 items-center justify-center" aria-label="Your location">
        <div class="absolute h-9 w-9 rounded-full bg-red-500/25 animate-ping"></div>
      <div style="position:relative;width:20px;height:20px;border-radius:50%;background:#dc2626;border:3px solid #FFFFFF;box-shadow:0 0 0 3px rgba(220,38,38,0.28),0 0 16px rgba(220,38,38,0.85);display:flex;align-items:center;justify-content:center;">
        <div style="width:6px;height:6px;background:#000000;border-radius:50%;"></div>  
        </div>
      </div>`;
        userMarkerRef.current = new maplibregl.Marker(el).setLngLat([longitude, latitude]).addTo(map.current);
      } else {
        userMarkerRef.current.setLngLat([longitude, latitude]);
      }
      (window as any).currentUserLngLat = [longitude, latitude];

      // Smooth initial fly-in to user location once GPS lock is acquired
      if (!hasFlownToUserRef.current) {
        hasFlownToUserRef.current = true;
        map.current.flyTo({ center: [longitude, latitude], zoom: activeStyle === OFFLINE_STYLE ? 15 : 17, pitch: 60, bearing: -15, duration: 2500 });
      }
    }
  }, [rawGeoPosition, isLoaded, navigationTarget, unlockedRewards, selectedNavTarget, activeStyle]);

  // Trigger a one-time local notification when navigating within 10m of an unfinished quest target
  useEffect(() => {
    if (!proximityNotificationsEnabled || !isNavigating || !userLocation) return;

    const target =
      (selectedNavTarget
        ? QUEST_TARGETS.find(
          (t) =>
            t.id === selectedNavTarget.name ||
            t.name.en === selectedNavTarget.name ||
            t.name.bs === selectedNavTarget.name ||
            t.name.de === selectedNavTarget.name ||
            t.name.tr === selectedNavTarget.name
        )
        : undefined) || QUEST_TARGETS.find((t) => t.id === activeTargetId);

    if (!target) return;
    if (isPoiRewardUnlocked(target.id, unlockedRewards)) return;
    if (notifiedQuestTargetIds.has(target.id)) return;

    const coords =
      QUEST_TARGET_COORDS[target.id] ||
      (selectedNavTarget ? { lat: selectedNavTarget.lat, lon: selectedNavTarget.lon } : null);
    if (!coords) return;

    const distanceMeters = getDistance(userLocation[0], userLocation[1], coords.lat, coords.lon);
    if (!isWithinQuestProximity(distanceMeters)) return;

    notifiedQuestTargetIds.add(target.id);

    const poiName = target.name[lang] || target.name.en || target.name.bs;
    const { title, body } = getQuestProximityNotification(target.id, poiName, lang);
    const msgs = QUEST_NOTIFICATION_MESSAGES[lang] || QUEST_NOTIFICATION_MESSAGES.en;

    void (async () => {
      const permStatus = await getNotificationPermission();
      if (permStatus === 'denied') {
        showProximityNotice(msgs.denied);
        return;
      }
      if (permStatus === 'unavailable') {
        showProximityNotice(msgs.unavailable);
        return;
      }

      try {
        if (Capacitor.isNativePlatform()) {
          if (Capacitor.getPlatform() === 'android') {
            try {
              await LocalNotifications.createChannel({
                id: 'tuzla_quest_proximity',
                name: 'Tuzla Quest Proximity',
                importance: 4,
                visibility: 1,
              });
            } catch (_) {
              /* channel may already exist */
            }
          }
          await LocalNotifications.schedule({
            notifications: [
              {
                id: getStableNotificationId(target.id),
                title,
                body,
                schedule: { at: new Date(Date.now() + 200) },
                channelId: 'tuzla_quest_proximity',
              },
            ],
          });
        } else {
          let shown = false;
          if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
            try {
              const registration = await navigator.serviceWorker.getRegistration();
              if (registration && typeof registration.showNotification === 'function') {
                await registration.showNotification(title, {
                  body,
                  icon: '/resources/TuzlaTourGuideIcon192x192.webp',
                  tag: `quest-proximity-${target.id}`,
                });
                shown = true;
              }
            } catch (_) {
              /* fall back to Notification constructor or in-app banner */
            }
          }
          if (!shown) {
            try {
              new Notification(title, {
                body,
                icon: '/assets/icons/icon-192x192.webp',
                tag: `quest-proximity-${target.id}`,
              });
              shown = true;
            } catch (_) {
              /* Mobile browsers disallow new Notification() without SW; fall back to in-app banner */
            }
          }
          if (!shown) {
            showProximityNotice(`${title} — ${body}`);
          }
        }
      } catch (err) {
        console.warn('[Quest Proximity] Notification failed:', err);
        showProximityNotice(msgs.failed);
      }
    })();
  }, [proximityNotificationsEnabled, isNavigating, selectedNavTarget, activeTargetId, userLocation, unlockedRewards, lang]);

  useEffect(() => {
    if (map.current) {
      const timer = setTimeout(() => { map.current?.resize(); }, 100);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div className="h-[calc(100vh-70px)] w-full relative flex flex-col overflow-hidden bg-slate-950 font-quicksand select-none">
      {/* Proximity Notification Status Banner */}
      <AnimatePresence>
        {proximityNotice && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="absolute top-3 left-3 right-3 z-50 mx-auto max-w-md rounded-2xl border border-amber-400/40 bg-slate-900/95 px-3.5 py-2.5 text-xs font-semibold text-amber-100 shadow-2xl backdrop-blur-xl flex items-center gap-2.5"
          >
            <Info size={16} className="shrink-0 text-amber-400" />
            <span className="flex-1 leading-snug">{proximityNotice}</span>
            <button
              type="button"
              onClick={() => setProximityNotice(null)}
              className="rounded-lg p-1 text-slate-400 hover:text-white"
              aria-label="Dismiss"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Map Container (Top 65%) */}
      <div
        ref={mapContainer}
        style={{ height: '65%' }}
        className="w-full relative overflow-hidden z-0 flex-shrink-0 border-b border-white/10 shadow-xl"
      />

      {/* Quest Compass & POI Distance Panel (Bottom 35%) */}
      <div
        style={{ height: '35%' }}
        className="w-full relative flex flex-col bg-slate-950 overflow-hidden shadow-2xl shrink-0 z-10"
      >
        {isGrandFinaleDone ? (
          <div className="flex h-full w-full items-center justify-center bg-white p-3">
            <img
              src="/assets/Gallery/ilovebos.webp"
              alt={lang === 'bs' ? 'Volim Bosnu i Hercegovinu' : 'I love Bosnia and Herzegovina'}
              className="h-full w-full object-contain"
            />
          </div>
        ) : activeTargetId ? (
          <QuestCompassPanel
            lang={lang}
            unlockedRewards={unlockedRewards}
            userLocation={userLocation ? { lat: userLocation[0], lng: userLocation[1] } : (rawGeoPosition ? { lat: rawGeoPosition.lat, lng: rawGeoPosition.lng } : null)}
            activeTargetId={activeTargetId}
            onSelectTarget={(poiId) => {
              setActiveTargetId(poiId);
              const coords = QUEST_TARGET_COORDS[poiId];
              if (coords && map.current) {
                map.current.flyTo({
                  center: [coords.lon, coords.lat],
                  zoom: activeStyle === OFFLINE_STYLE ? 15 : 17,
                  pitch: 55,
                  bearing: -15,
                  duration: 1500,
                });
              }
            }}
            onOpenScanner={() => setIsScannerOpen(true)}
            onStartNavigation={(name, lat, lon) => handleStartNavigation(name, lat, lon)}
            onPlayAudio={(poiId, title, audioUrl) => {
              if ((window as any).playPoiAudio) (window as any).playPoiAudio(poiId, title, audioUrl);
            }}
          />
        ) : null}
      </div>

      {showIllustratedMap && (
        <QuestIllustratedMap
          lang={lang}
          unlockedRewards={unlockedRewards}
          onClose={() => setShowIllustratedMap(false)}
          onNavigate={(target) => {
            setShowIllustratedMap(false);
            const coordinates = QUEST_TARGET_COORDS[target.id];
            if (coordinates) {
              setActiveTargetId(target.id);
              handleStartNavigation(target.name[lang] || target.name.en || target.name.bs, coordinates.lat, coordinates.lon);
            }
          }}
          onScan={() => { setShowIllustratedMap(false); setIsScannerOpen(true); }}
        />
      )}

      {/* FLOATING ACTION BUTTONS (ILLUSTRATED MAP, LOCATION, RULES, LAYERS) */}
      <div
        className="absolute z-[65] flex flex-col items-center gap-2 transition-all duration-150 left-3"
        style={{ bottom: 'calc(35% + 0.85rem)' }}
      >
        <button
          onClick={() => setShowIllustratedMap(true)}
          className="w-9 h-9 flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-700 border border-amber-400/50 rounded-full shadow-lg text-amber-300 active:scale-95 transition-all hover:from-blue-500 hover:to-blue-600"
          title={lang === 'bs' ? 'Ilustrovana mapa potrage' : lang === 'de' ? 'Illustrierte Quest-Karte' : lang === 'tr' ? 'Resimli görev haritası' : 'Illustrated quest map'}
          aria-label="Open illustrated quest map"
        >
          <MapIcon size={16} />
        </button>

        <button
          onClick={() => {
            if (userLocationRef.current && map.current) {
              map.current.flyTo({
                center: [userLocationRef.current[0], userLocationRef.current[1]],
                zoom: activeStyle === OFFLINE_STYLE ? 15 : 17.5,
                pitch: 60,
                bearing: -15,
                duration: 2000
              });
            } else if (rawGeoPosition && map.current) {
              map.current.flyTo({
                center: [rawGeoPosition.lng, rawGeoPosition.lat],
                zoom: activeStyle === OFFLINE_STYLE ? 15 : 17.5,
                pitch: 60,
                bearing: -15,
                duration: 2000
              });
            } else if (navigator.geolocation && map.current) {
              navigator.geolocation.getCurrentPosition((pos) => {
                const { longitude, latitude } = pos.coords;
                userLocationRef.current = [longitude, latitude];
                setUserLocation([latitude, longitude]);
                map.current?.flyTo({
                  center: [longitude, latitude],
                  zoom: activeStyle === OFFLINE_STYLE ? 15 : 17.5,
                  pitch: 60,
                  bearing: -15,
                  duration: 2000
                });
              });
            }
          }}
          className="w-9 h-9 flex items-center justify-center bg-purple-600/90 backdrop-blur-xl border border-purple-400/40 rounded-full shadow-lg text-white active:scale-95 transition-all hover:bg-purple-500"
          title={lang === 'bs' ? 'Moja Lokacija' : 'My Location'}
        >
          <Navigation size={16} />
        </button>
        <button
          onClick={() => setShowStepCounter(true)}
          className={`relative w-9 h-9 flex items-center justify-center backdrop-blur-xl border rounded-full shadow-lg active:scale-95 transition-all ${isStepCounterEnabled
            ? 'bg-emerald-600/90 border-emerald-400/60 text-white hover:bg-emerald-500'
            : 'bg-slate-900/90 border-amber-400/30 text-amber-300 hover:text-white'
            }`}
          title={lang === 'bs' ? 'Šetnjom do zdravlja' : lang === 'de' ? 'Zu Fuß zur Gesundheit' : lang === 'tr' ? 'Sağlık İçin Yürüyüş' : 'Walking to Health'}
          aria-label="Open Walking to Health"
        >
          <Footprints size={16} />
          {isStepCounterEnabled && (
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-300 ring-2 ring-slate-950" />
          )}
        </button>
        <button onClick={() => setShowRules((prev) => !prev)} className="w-9 h-9 flex items-center justify-center bg-slate-900/90 backdrop-blur-xl border border-purple-400/30 rounded-full shadow-lg text-purple-400 hover:text-white active:scale-95 transition-all" title={lang === 'bs' ? 'Pravila Potrage' : 'Quest Rules'}><Info size={16} /></button>
        <button onClick={() => setShowLayerMenu((prev) => !prev)} className="w-9 h-9 flex items-center justify-center bg-slate-900/90 backdrop-blur-xl border border-purple-400/40 rounded-full shadow-xl text-purple-400 hover:text-white hover:border-purple-400 active:scale-95 transition-all" title={lang === 'bs' ? 'Promijeni Sloj Mape' : 'Switch Map Layer'}><Layers size={16} /></button>
      </div>

      {/* Layer Menu Dropdown */}
      <AnimatePresence>
        {showLayerMenu && (
          <motion.div initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.9 }} className="absolute z-[68] w-64 p-3 bg-slate-900/95 backdrop-blur-2xl border border-blue-500/30 rounded-2xl shadow-2xl space-y-1.5 transition-all duration-150 left-16" style={{ bottom: 'calc(35% + 0.85rem)' }}>
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2 py-1 border-b border-white/5 flex items-center justify-between"><span>{lang === 'bs' ? 'Sloj Mape' : 'Map Layer'}</span><Layers size={12} className="text-blue-400" /></div>
            {MAP_LAYER_OPTIONS.map((layerOpt) => {
              const isSelected = activeStyle === layerOpt.url;
              return (
                <button key={layerOpt.id} onClick={() => handleSwitchLayer(layerOpt.url)} className={`w-full px-3 py-2.5 rounded-xl text-xs font-bold text-left flex items-center justify-between transition-all ${isSelected ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}>
                  <span className="truncate">{layerOpt.name[lang as 'bs' | 'en'] || layerOpt.name.bs}</span>
                  {isSelected && <Check size={14} className="shrink-0 text-white" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quest Game Rules Dialog */}
      <AnimatePresence>
        {showRules && (
          <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute z-[68] max-w-[300px] p-4 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-amber-500/40 shadow-2xl text-xs text-slate-200 left-16" style={{ bottom: 'calc(35% + 0.85rem)' }}>
            <div className="flex items-center justify-between mb-2 pb-1 border-b border-white/10">
              <span className="font-black text-amber-400 uppercase tracking-wide text-[10px]">{QUEST_GAME_RULES[lang]?.title || QUEST_GAME_RULES.en.title}</span>
              <button onClick={() => setShowRules(false)} className="text-white/60 hover:text-white"><X size={14} /></button>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-300 font-medium">{QUEST_GAME_RULES[lang]?.text || QUEST_GAME_RULES.en.text}</p>
            <button
              type="button"
              onClick={() => void handleToggleProximityNotifications()}
              className={`mt-3 w-full rounded-xl border px-3 py-2.5 text-left text-[11px] font-bold transition-colors ${proximityNotificationsEnabled ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300' : 'border-white/15 bg-white/5 text-slate-200'}`}
            >
              <span className="flex items-center gap-2">
                <Bell size={14} />
                {lang === 'bs'
                  ? (proximityNotificationsEnabled ? 'Isključi obavijesti za blizinu' : 'Uključi obavijesti za blizinu')
                  : (proximityNotificationsEnabled ? 'Turn off nearby reminders' : 'Enable nearby reminders')}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>


      <QuestStepCounterModal
        isOpen={showStepCounter}
        onClose={() => setShowStepCounter(false)}
        lang={lang}
        isEnabled={isStepCounterEnabled}
        onToggleEnabled={toggleStepCounter}
        stepsByPhase={stepsByPhase}
        totalSteps={totalSteps}
        distanceMetersByPhase={distanceMetersByPhase}
        totalDistanceMeters={totalDistanceMeters}
        caloriesByPhase={caloriesByPhase}
        totalCalories={totalCalories}
        weightKg={weightKg}
        onChangeWeightKg={setWeightKg}
        heightCm={heightCm}
        onChangeHeightCm={setHeightCm}
        stepBonusXp={stepBonusXp}
        currentPhase={currentPhase}
        isGrandFinaleDone={isGrandFinaleDone}
        onReset={resetSteps}
      />

      {!isGrandFinaleDone && isScannerOpen && (
        <React.Suspense fallback={null}>
          <QrScannerModal
            isOpen={isScannerOpen}
            onClose={() => setIsScannerOpen(false)}
            lang={lang}
            unlockedRewards={unlockedRewards}
            onRewardFound={onRewardFound}
            onSelectVideo={(videoUrl) => {
              const target = QUEST_TARGETS.find(q => (q as any).video === videoUrl);
              const name = target ? (target.name[lang as keyof typeof target.name] || target.name.en || target.name.bs) : 'Cinematic Video';
              setPlayingQuestVideo({ url: videoUrl, title: name });
            }}
          />
        </React.Suspense>
      )}

      {/* Direct Video Overlay in Map View */}
      <AnimatePresence>
        {playingQuestVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[7000] bg-slate-950/95 backdrop-blur-xl flex flex-col items-center justify-center p-0 sm:p-6"
          >
            {(() => {
              const isVertical = playingQuestVideo.url.includes('MesaSelimovic');
              return (
                <div className={`w-full bg-black border-0 sm:border border-white/15 overflow-hidden shadow-2xl flex flex-col h-full sm:h-auto ${isVertical
                  ? 'sm:max-w-[420px] sm:max-h-[92vh] rounded-none sm:rounded-[2.5rem]'
                  : 'sm:max-w-2xl rounded-none sm:rounded-[2.5rem]'
                  }`}>
                  <div className="p-3.5 sm:p-4 flex items-center justify-between border-b border-white/10 bg-white/5 shrink-0">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center border border-amber-400/30">
                        <Play className="w-4 h-4 fill-amber-400" />
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase text-amber-400 tracking-wider block">
                          {lang === 'bs' ? 'Cinematic Video' : 'Cinematic Video'}
                        </span>
                        <h3 className="text-sm sm:text-base font-black text-white uppercase tracking-tight truncate max-w-[200px] sm:max-w-xs">
                          {playingQuestVideo.title}
                        </h3>
                      </div>
                    </div>

                    <button
                      onClick={() => setPlayingQuestVideo(null)}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                      aria-label="Close"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className={`relative w-full bg-black flex items-center justify-center overflow-hidden ${isVertical
                    ? 'flex-1 sm:flex-none sm:aspect-[9/16] sm:max-h-[75vh]'
                    : 'flex-1 sm:flex-none aspect-video sm:max-h-[60vh]'
                    }`}>
                    <OnlineVideoPlayer
                      src={playingQuestVideo.url}
                      lang={lang}
                      autoPlay
                      controls
                      playsInline
                      preload="auto"
                      className={`w-full h-full ${isVertical ? 'object-cover sm:object-contain' : 'object-contain'}`}
                    />
                  </div>

                  <div className="p-3.5 sm:p-4 border-t border-white/10 bg-white/5 flex items-center justify-between shrink-0">
                    <span className="text-[11px] sm:text-xs font-bold text-slate-400 truncate max-w-[170px] sm:max-w-none">
                      {lang === 'bs' ? 'Tuzla Tour Video Vodič' : 'Tuzla Tour Video Guide'}
                    </span>
                    <button
                      onClick={() => setPlayingQuestVideo(null)}
                      className="px-5 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-xs uppercase tracking-wider hover:scale-105 active:scale-95 transition-all"
                    >
                      {lang === 'bs' ? 'Zatvori' : 'Close'}
                    </button>
                  </div>
                </div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MapQuestView;
