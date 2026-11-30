import React, { useState, useEffect, useRef, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { App as CapApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { Menu } from 'lucide-react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();
import { Analytics } from "@vercel/analytics/react"
import CookieConsentBanner from './components/CookieConsentBanner';
import Sidebar from './components/Sidebar';
import LandingPage from './components/LandingPage';
import LanguageSelector from './components/LanguageSelector';
import FullScreenImageViewer from './components/FullScreenImageViewer';
import ErrorBoundary from './components/ErrorBoundary';
import ReloadPrompt from './components/ReloadPrompt';
import OfflineIndicator from './components/OfflineIndicator';
import MapQuestView from "./components/MapQuestView";
import { AppTab } from './types';
import { supabase } from './lib/supabaseClient';
import { ensurePlayerSession } from './lib/playerSession';
import { QUEST_TARGETS } from './constants/questData';
import { ImageProvider } from './hooks/ImageContext';
import { GlobalAppProvider, useGlobalApp } from './contexts/GlobalAppContext';
import { AudioGuideProvider, useAudioGuide } from './contexts/AudioGuideContext';
import AudioControlBar from './components/AudioControlBar';
import { useDraggablePopups } from './hooks/useDraggablePopups';
import { useGeolocationWatcher } from './hooks/useGeolocationWatcher';
import { SpeedInsights } from "@vercel/speed-insights/react"
import { TvrtkoScratchCardModal } from './components/TvrtkoScratchCardModal';
import { KulinCharterModal } from './components/KulinCharterModal';
import { PhaseCelebrationModal } from './components/PhaseCelebrationModal';
import MapView from './components/MapView';
import CityGuide from './components/CityGuide';
const KULIN_BAN_STONE_COORDS = { lat: 44.538791, lon: 18.678778 };

function getDistanceMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371e3;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}


import Transportation from './components/Transportation';
import PlayerDashboard from './components/PlayerDashboard';
import TaskManager from './components/TaskManager';
import { PracticalTravelInfo } from './components/PracticalTravelInfo';

const History = React.lazy(() => import('./components/History'));
const Food = React.lazy(() => import('./components/Food'));
const Accommodation = React.lazy(() => import('./components/Accommodation'));
const getTabFromPath = (path: string): AppTab => {
  switch (path) {
    case '/': return AppTab.LANDING;
    case '/city-guide': return AppTab.CITY_GUIDE;
    case '/history': return AppTab.HISTORY;
    case '/transportation': return AppTab.TRANSPORTATION;
    case '/map': return AppTab.MAP;
    case '/quest': return AppTab.QUEST;
    case '/qr-scan': return AppTab.QUEST;
    case '/dashboard': return AppTab.DASHBOARD;
    case '/admin': return AppTab.DASHBOARD;
    case '/task-manager': return AppTab.TASK_MANAGER;
    case '/quick-tour-info': return AppTab.QUICK_TOUR_INFO;
    case '/food': return AppTab.FOOD;
    case '/accommodation': return AppTab.ACCOMMODATION;
    case '/ar': return AppTab.QUEST;
    default: return AppTab.LANDING;
  }
};

const getPathFromTab = (tab: AppTab): string => {
  switch (tab) {
    case AppTab.LANDING: return '/';
    case AppTab.CITY_GUIDE: return '/city-guide';
    case AppTab.HISTORY: return '/history';
    case AppTab.TRANSPORTATION: return '/transportation';
    case AppTab.MAP: return '/map';
    case AppTab.QUEST: return '/quest';
    case AppTab.QR_SCAN: return '/quest';
    case AppTab.DASHBOARD: return '/dashboard';
    case AppTab.TASK_MANAGER: return '/task-manager';
    case AppTab.QUICK_TOUR_INFO: return '/quick-tour-info';
    case AppTab.FOOD: return '/food';
    case AppTab.ACCOMMODATION: return '/accommodation';
    case AppTab.AR: return '/quest';
    default: return '/';
  }
};

const AppContent: React.FC = () => {
  const {
    lang,
    setLang,
    features,
    unlockedRewards,
    setUnlockedRewards,
    isTvrtkoScratchOpen,
    setIsTvrtkoScratchOpen,
    isKulinCharterCubeOpen,
    setIsKulinCharterCubeOpen,
    activePhaseCelebration,
    setActivePhaseCelebration,
  } = useGlobalApp();
  const {
    currentNarration,
    isPlaying,
    isPaused,
    isMuted,
    playNarration,
    pauseNarration,
    resumeNarration,
    stopNarration,
    toggleMute,
    disableAudioGuide
  } = useAudioGuide();
  const navigate = useNavigate();
  const location = useLocation();
  const [analyticsConsent, setAnalyticsConsent] = useState(false);
  const isLocationTab = location.pathname === '/map' || location.pathname === '/quest';
  useDraggablePopups();

  const { position: userGps } = useGeolocationWatcher({
    enabled: isLocationTab,
    requestPermission: isLocationTab,
  });

  const hasAutoOpenedCharterRef = useRef(false);

  // Automatically open 3D Charter of Kulin Ban HTML when user reaches coordinates 44.538791, 18.678778
  useEffect(() => {
    if (!userGps) return;
    const dist = getDistanceMeters(
      userGps.lat,
      userGps.lng,
      KULIN_BAN_STONE_COORDS.lat,
      KULIN_BAN_STONE_COORDS.lon
    );

    if (dist <= 20 && !hasAutoOpenedCharterRef.current) {
      hasAutoOpenedCharterRef.current = true;
      setIsKulinCharterCubeOpen(true);
    }
  }, [userGps, setIsKulinCharterCubeOpen]);

  const activeTab = getTabFromPath(location.pathname);
  const [navigationTarget, setNavigationTarget] = useState<any | null>(null);
  const [autoOpenScanner, setAutoOpenScanner] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  // ── Sequential onboarding state ──────────────────────────────────
  const [onboardingHeroPlaying, setOnboardingHeroPlaying] = useState(false);
  const [onboardingVideoEnded, setOnboardingVideoEnded] = useState(false);
  const [notificationConsent, setNotificationConsent] = useState<boolean | null>(() => {
    try {
      if (typeof Notification === 'undefined' || Notification.permission !== 'default') {
        return true;
      }
      return sessionStorage.getItem('tuzla_notif_asked') === 'true' ? true : null;
    } catch {
      return null;
    }
  });
  const [locationPermissionDone, setLocationPermissionDone] = useState(false);
  const [cameraPermissionDone, setCameraPermissionDone] = useState(false);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<any>(null);

  // Capture the native PWA "Add to Home Screen" event
  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Step 2: When hero video ends (~18s) → request Location permission
  useEffect(() => {
    if (!onboardingVideoEnded || locationPermissionDone) return;
    if (!navigator.geolocation) { setLocationPermissionDone(true); return; }
    navigator.geolocation.getCurrentPosition(
      () => setLocationPermissionDone(true),
      () => setLocationPermissionDone(true), // mark done even on denial so the chain continues
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [onboardingVideoEnded, locationPermissionDone]);

  // Step 3: After location → request Camera permission
  useEffect(() => {
    if (!locationPermissionDone || cameraPermissionDone) return;
    // Small delay so the user doesn't get two permission dialogs at once
    const timer = setTimeout(() => {
      if (Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android') {
        import('@capacitor/camera').then(({ Camera }) => {
          Camera.requestPermissions()
            .then(() => setCameraPermissionDone(true))
            .catch(() => setCameraPermissionDone(true));
        }).catch(() => setCameraPermissionDone(true));
      } else {
        // On web, ask via getUserMedia (shows browser permission prompt)
        if (navigator.mediaDevices?.getUserMedia) {
          navigator.mediaDevices.getUserMedia({ video: true })
            .then(stream => { stream.getTracks().forEach(t => t.stop()); setCameraPermissionDone(true); })
            .catch(() => setCameraPermissionDone(true));
        } else {
          setCameraPermissionDone(true);
        }
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [locationPermissionDone, cameraPermissionDone]);

  // Step 4: After camera → show Install prompt (if available)
  useEffect(() => {
    if (!cameraPermissionDone || !deferredInstallPrompt) return;
    const timer = setTimeout(() => setShowInstallPrompt(true), 1200);
    return () => clearTimeout(timer);
  }, [cameraPermissionDone, deferredInstallPrompt]);

  // Notification permission handler
  const handleNotificationAccept = async () => {
    try {
      if (typeof Notification !== 'undefined') {
        const result = await Notification.requestPermission();
        setNotificationConsent(result === 'granted');
      } else {
        setNotificationConsent(false);
      }
    } catch {
      setNotificationConsent(false);
    }
    try { sessionStorage.setItem('tuzla_notif_asked', 'true'); } catch {}
  };

  const handleNotificationDismiss = () => {
    setNotificationConsent(false);
    try { sessionStorage.setItem('tuzla_notif_asked', 'true'); } catch {}
  };

  // Install click handler
  const handleInstallClick = async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
    }
    setShowInstallPrompt(false);
    setDeferredInstallPrompt(null);
  };

  // Callbacks passed to LandingPage
  const handleHeroVideoStart = () => setOnboardingHeroPlaying(true);
  const handleHeroVideoEnd = () => { setOnboardingHeroPlaying(false); setOnboardingVideoEnded(true); };
  // ── End sequential onboarding ────────────────────────────────────

  useEffect(() => {
    const scrollToTop = () => {
      if (mainRef.current) {
        mainRef.current.scrollTop = 0;
      }
      window.scrollTo(0, 0);
    };
    scrollToTop();
    const rafId = requestAnimationFrame(scrollToTop);
    return () => cancelAnimationFrame(rafId);
  }, [location.pathname]);


  const completeQuest = async (
    questId: string,
    qrPayload: string,
    position: { lat: number; lon: number } | null
  ): Promise<{ ok: boolean; code?: string; xp_awarded?: number; xp_total?: number; level?: number }> => {
    try {
      const playerSession = await ensurePlayerSession(lang === 'bs' ? 'Gost istraživač' : 'Guest explorer');
      if (!playerSession.user) return { ok: false, code: 'auth_required' };

      // The database quest key uses the legacy spelling "palancinkara";
      // the app's public POI identifier remains "palacinkara".
      const canonicalId = questId === 'palacinkara' ? 'palancinkara' : questId;

      // The server validates that sha256(p_qr_payload) matches the quest's qr_code_id.
      // Send the canonical quest id so all matched QR variants (geo:, URLs, paths) succeed.
      const payloadToSend = qrPayload && qrPayload.trim().toLowerCase() === canonicalId
        ? qrPayload.trim()
        : canonicalId;

      const { data, error } = await (supabase as any).rpc('complete_tuzla_quest', {
        p_quest_id: canonicalId,
        p_qr_payload: payloadToSend,
        p_lat: position?.lat ?? null,
        p_lon: position?.lon ?? null
      });
      if (error) throw error;

      if (data?.ok) {
        setUnlockedRewards((previous) => previous.includes(questId) ? previous : [...previous, questId]);
      }
      return data || { ok: false, code: 'empty_response' };
    } catch (error) {
      console.error('[Quest] Secure completion failed:', error);
      const message = error instanceof Error ? error.message : 'quest_completion_failed';
      return { ok: false, code: message.toLowerCase().includes('anonymous') ? 'anonymous_sign_in_disabled' : 'quest_completion_failed' };
    }
  };

  const navigateToTab = (tab: AppTab, options?: { openScanner?: boolean }) => {
    const path = getPathFromTab(tab);
    if (location.pathname !== path) {
      navigate(path);
    } else if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
    setAutoOpenScanner(options?.openScanner || false);
    setIsDrawerOpen(false);
  };

  useEffect(() => {
    const handleBackButton = async () => {
      if (isDrawerOpen) {
        setIsDrawerOpen(false);
        return;
      }

      if (location.pathname !== '/') {
        navigate(-1);
      } else {
        const confirmed = window.confirm(lang === 'bs' ? 'Da li želite izaći iz aplikacije?' : 'Would you like to exit app?');
        if (confirmed) {
          CapApp.exitApp();
        }
      }
    };

    if (Capacitor.getPlatform() === 'web') return;

    const registration = CapApp.addListener('backButton', handleBackButton);

    return () => {
      registration.then(r => r.remove()).catch(() => { });
    };
  }, [isDrawerOpen, lang, location.pathname, navigate]);

  useEffect(() => {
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

    (window as any).openQRScan = () => {
      navigate('/qr-scan');
    };

    (window as any).openTvrtkoScratch = () => {
      setIsTvrtkoScratchOpen(true);
    };

    (window as any).openKulinCharter = () => {
      setIsKulinCharterCubeOpen(true);
    };

    return () => {
      delete (window as any).playPoiAudio;
      delete (window as any).openQRScan;
      delete (window as any).openTvrtkoScratch;
      delete (window as any).openKulinCharter;
    };
  }, [lang, currentNarration, isPlaying, playNarration, pauseNarration, navigate]);

  return (
    <ImageProvider>
      <ReloadPrompt />
      <OfflineIndicator lang={lang} />
      <CookieConsentBanner lang={lang} onConsentChange={setAnalyticsConsent} />
      {analyticsConsent && (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      )}

      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-[80] border-b border-slate-100 flex items-center justify-between px-3 sm:px-6 shadow-sm" style={{ height: 'calc(58px + env(safe-area-inset-top, 0px))', paddingTop: 'env(safe-area-inset-top, 0px)' }}>
        <div className="flex items-center z-10 w-16 sm:w-20">
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="flex flex-col items-center justify-center p-0.7 bg-transparent border-none transition-all active:scale-95 group focus:outline-none"
          >
            <Menu className="w-6 h-6 sm:w-7 sm:h-7 text-blue-900 transition-transform group-hover:scale-110" />
            <span className="text-[9px] sm:text-[10px] uppercase font-bold text-blue-900 mt-0.5">Menu</span>
          </button>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center justify-center z-0 w-[55%] sm:w-auto pointer-events-none">
          <h1 className="text-[4vw] sm:text-xl lg:text-2xl font-black tracking-tight leading-none uppercase flex flex-row flex-wrap sm:flex-nowrap justify-center items-center gap-1 sm:gap-1.5 text-center">
            <span className="text-blue-900">Tuzla</span>
            <span className="text-blue-500">Tour</span>
            <span className="text-amber-500">Guide</span>
          </h1>
        </div>

        <div className="flex items-center justify-end z-10 w-16 sm:w-20">
          <LanguageSelector currentLang={lang} onSelect={setLang} />
        </div>
      </header>

      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="remove-black-background" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="
            1 0 0 0 0
            0 1 0 0 0
            0 0 1 0 0
            1 1 1 0 -0.05
          " />
        </filter>
      </svg>

      <div className="relative h-[100dvh] min-h-[100dvh] max-h-[100dvh] w-full max-w-full bg-white flex overflow-hidden" style={{ paddingTop: 'calc(58px + env(safe-area-inset-top, 0px))' }}>
        <Sidebar
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          activeTab={activeTab}
          onSelectTab={navigateToTab}
          lang={lang}
        />

        <div
          className="flex-1 flex flex-col overflow-hidden w-full min-w-0"
          style={{
            height: 'calc(100dvh - 58px - env(safe-area-inset-top, 0px))',
            minHeight: 'calc(100dvh - 58px - env(safe-area-inset-top, 0px))',
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
          }}
        >
          <main
            ref={mainRef}
            className="flex-1 overflow-y-auto overflow-x-hidden overscroll-y-contain flex flex-col w-full min-w-0"
            style={{
              WebkitOverflowScrolling: 'touch',
              touchAction: 'pan-y',
            }}
          >
            <ErrorBoundary>
              <Suspense fallback={
                <div className="h-full flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-50">
                  <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
                  <p className="text-blue-900 font-black uppercase text-xs tracking-widest animate-pulse">
                    {lang === 'en' ? 'Loading Tuzla...' : 'Učitavanje...'}
                  </p>
                </div>
              }>
                <Routes>
                  <Route path="/" element={<LandingPage lang={lang} onNavigate={navigateToTab} onVideoStart={handleHeroVideoStart} onVideoEnd={handleHeroVideoEnd} />} />
                  <Route path="/city-guide" element={<CityGuide lang={lang} />} />
                  <Route path="/history" element={<History lang={lang} />} />
                  <Route path="/transportation" element={<Transportation lang={lang} />} />
                  <Route path="/map" element={
                    <MapView
                      lang={lang}
                      features={features}
                      unlockedRewards={unlockedRewards}
                      navigationTarget={navigationTarget}
                      onClearNavigation={() => setNavigationTarget(null)}
                    />
                  } />
                  <Route path="/quest" element={
                    <MapQuestView
                      lang={lang}
                      features={features}
                      unlockedRewards={unlockedRewards}
                      onRewardFound={completeQuest}
                      navigationTarget={navigationTarget}
                      onClearNavigation={() => setNavigationTarget(null)}
                      initialOpenScanner={autoOpenScanner}
                    />
                  } />
                  <Route path="/qr-scan" element={<Navigate to="/quest" replace />} />
                  <Route path="/dashboard" element={
                    <PlayerDashboard
                      lang={lang}
                      onNavigateToTarget={(target) => {
                        setNavigationTarget(target);
                        navigateToTab(AppTab.QUEST);
                      }}
                    />
                  } />
                  <Route path="/admin" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/task-manager" element={<TaskManager lang={lang} onOpenQuickTourInfo={() => navigateToTab(AppTab.QUICK_TOUR_INFO)} />} />
                  <Route
                    path="/quick-tour-info"
                    element={
                      <div className="w-full mx-auto max-w-5xl px-3 sm:px-6 py-4 sm:py-6 pb-28">
                        <PracticalTravelInfo
                          lang={lang}
                          onSwitchToItinerary={() => navigateToTab(AppTab.TASK_MANAGER)}
                        />
                      </div>
                    }
                  />
                  <Route
                    path="/food"
                    element={
                      <Food
                        lang={lang}
                        onNavigateToTarget={(target) => {
                          setNavigationTarget(target);
                          navigateToTab(AppTab.MAP);
                        }}
                      />
                    }
                  />
                  <Route path="/accommodation" element={<Accommodation lang={lang} />} />
                  <Route path="/ar" element={<Navigate to="/quest" replace />} />

                </Routes>
              </Suspense>
            </ErrorBoundary>
          </main>
        </div>
      </div>

      {/* Floating Global Audio Control Bar */}
      {currentNarration && (
        <AudioControlBar
          lang={lang}
          title={currentNarration.title}
          isPlaying={isPlaying}
          isPaused={isPaused}
          isMuted={isMuted}
          onPlay={resumeNarration}
          onPause={pauseNarration}
          onResume={resumeNarration}
          onStop={stopNarration}
          onToggleMute={toggleMute}
          onDisableAudioGuide={disableAudioGuide}
          onClose={stopNarration}
        />
      )}

      <FullScreenImageViewer />
      {/* King Tvrtko Celebration & Scratch Card Modal */}
      <TvrtkoScratchCardModal
        isOpen={isTvrtkoScratchOpen}
        onClose={() => setIsTvrtkoScratchOpen(false)}
        lang={lang}
        onNavigateToStone={() => {
          setNavigationTarget({
            name: lang === 'bs' ? 'Spomen-ploča Povelja Kulina bana' : 'Charter of Kulin Ban Stone',
            lat: KULIN_BAN_STONE_COORDS.lat,
            lon: KULIN_BAN_STONE_COORDS.lon,
          });
          navigateToTab(AppTab.QUEST);
        }}
      />

      {/* 3D Charter of Kulin Ban Cube Modal (Autoplays on coords 44.538791, 18.678778) */}
      <KulinCharterModal
        isOpen={isKulinCharterCubeOpen}
        onClose={() => setIsKulinCharterCubeOpen(false)}
        lang={lang}
      />

      {/* Phase Completion Celebration & Reward Modal (Old Town, Bosnian Kingdom, Pannonian Sailor) */}
      <PhaseCelebrationModal
        phase={activePhaseCelebration}
        isOpen={activePhaseCelebration !== null}
        onClose={() => setActivePhaseCelebration(null)}
        lang={lang}
        onContinue={() => {
          setActivePhaseCelebration(null);
          navigateToTab(AppTab.QUEST);
        }}
      />

      {/* ── Sequential Onboarding Overlays ─────────────────────── */}

      {/* Step 1: Notification consent (shown while hero video plays) */}
      {notificationConsent === null && onboardingHeroPlaying && (
        <div className="fixed inset-0 flex items-end justify-center z-[90] pointer-events-none pb-6 px-4">
          <div className="pointer-events-auto w-full max-w-sm bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-blue-100 p-5 text-center animate-in slide-in-from-bottom-4">
            <div className="flex items-center justify-center gap-2 mb-3">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              <span className="text-sm font-bold text-blue-900">
                {lang === 'bs' ? 'Obavijesti' : lang === 'de' ? 'Benachrichtigungen' : lang === 'tr' ? 'Bildirimler' : 'Notifications'}
              </span>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              {lang === 'bs' ? 'Dozvolite obavijesti da budete u toku s novim nagradama i ažuriranjima.' : lang === 'de' ? 'Erlauben Sie Benachrichtigungen, um über Belohnungen und Updates informiert zu bleiben.' : lang === 'tr' ? 'Ödüller ve güncellemeler hakkında bilgilendirilmek için bildirimlere izin verin.' : 'Allow notifications to stay updated on new rewards and quest updates.'}
            </p>
            <div className="flex gap-2">
              <button onClick={handleNotificationDismiss} className="flex-1 py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors">
                {lang === 'bs' ? 'Ne sada' : lang === 'de' ? 'Nicht jetzt' : lang === 'tr' ? 'Şimdi değil' : 'Not now'}
              </button>
              <button onClick={handleNotificationAccept} className="flex-1 py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors shadow-md">
                {lang === 'bs' ? 'Dozvoli' : lang === 'de' ? 'Erlauben' : lang === 'tr' ? 'İzin ver' : 'Allow'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Install app prompt (shown after all permissions) */}
      {showInstallPrompt && (
        <div className="fixed inset-0 flex items-end justify-center z-[90] pointer-events-none pb-6 px-4">
          <div className="pointer-events-auto w-full max-w-sm bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-green-100 p-5 text-center animate-in slide-in-from-bottom-4">
            <div className="flex items-center justify-center gap-2 mb-3">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              <span className="text-sm font-bold text-green-900">
                {lang === 'bs' ? 'Instaliraj aplikaciju' : lang === 'de' ? 'App installieren' : lang === 'tr' ? 'Uygulamayı yükle' : 'Install App'}
              </span>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              {lang === 'bs' ? 'Instalirajte Tuzla Tour Guide za brži pristup, offline rad i bolji doživljaj.' : lang === 'de' ? 'Installieren Sie Tuzla Tour Guide für schnelleren Zugriff und Offline-Nutzung.' : lang === 'tr' ? 'Daha hızlı erişim ve çevrimdışı kullanım için Tuzla Tour Guide yükleyin.' : 'Install Tuzla Tour Guide for faster access, offline use, and a better experience.'}
            </p>
            <div className="flex gap-2">
              <button onClick={() => setShowInstallPrompt(false)} className="flex-1 py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors">
                {lang === 'bs' ? 'Kasnije' : lang === 'de' ? 'Später' : lang === 'tr' ? 'Sonra' : 'Later'}
              </button>
              <button onClick={handleInstallClick} className="flex-1 py-2.5 px-3 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-bold transition-colors shadow-md">
                {lang === 'bs' ? 'Instaliraj' : lang === 'de' ? 'Installieren' : lang === 'tr' ? 'Yükle' : 'Install'}
              </button>
            </div>
          </div>
        </div>
      )}

    </ImageProvider>
  );
};

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <GlobalAppProvider>
        <AudioGuideProvider>
          <BrowserRouter>
            <ErrorBoundary>
              <AppContent />
            </ErrorBoundary>
          </BrowserRouter>
        </AudioGuideProvider>
      </GlobalAppProvider>
    </QueryClientProvider>
  );
};

export default App;
