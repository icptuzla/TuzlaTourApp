import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Clock,
  Download,
  Footprints,
  Mountain,
  Route as RouteIcon,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { Preferences } from '@capacitor/preferences';
import { Language } from '../types';
import {
  WALKING_ROUTES,
  WalkingRoute,
  WalkingRouteCategory,
  buildRouteGeoJson,
  buildRouteGpx,
  estimateRouteSteps,
  triggerFileDownload,
} from '../constants/walkingRoutes';
import {
  STEPS_PER_XP_MILESTONE,
  XP_PER_10K_MILESTONE,
  parsePhaseNumberMap,
} from '../utils/stepCounterEngine';

interface WalkingToHealthViewProps {
  lang: Language;
  onOpenQuestMap?: () => void;
}

const COPY: Record<
  Language,
  {
    badge: string;
    title: string;
    subtitle: string;
    liveSteps: string;
    liveDistance: string;
    liveCalories: string;
    xpEarned: string;
    xpProgressNote: string;
    openQuestMap: string;
    filterAll: string;
    filterCity: string;
    filterHiking: string;
    estSteps: string;
    elevation: string;
    duration: string;
    downloadGpx: string;
    downloadGeoJson: string;
    difficulty: Record<WalkingRoute['difficulty'], string>;
  }
> = {
  bs: {
    badge: 'Aktivnost i rute',
    title: 'Šetnjom do zdravlja',
    subtitle: 'Odaberite gradsku ili planinarsku rutu, pratite korake, preuzmite GPX/GeoJSON putanju i osvajajte XP.',
    liveSteps: 'Ukupno koraka',
    liveDistance: 'Udaljenost',
    liveCalories: 'Kalorije',
    xpEarned: 'Osvojeni XP',
    xpProgressNote: 'Svaka faza sa 10.000 koraka donosi +100 XP bonusa',
    openQuestMap: 'Otvori Quest Mapu',
    filterAll: 'Sve rute',
    filterCity: 'Gradske',
    filterHiking: 'Planinarske',
    estSteps: 'Procjena koraka',
    elevation: 'Uspon',
    duration: 'Trajanje',
    downloadGpx: 'Preuzmi GPX',
    downloadGeoJson: 'Preuzmi GeoJSON',
    difficulty: { easy: 'Lagano', moderate: 'Umjereno', challenging: 'Zahtjevno' },
  },
  en: {
    badge: 'Activity & Routes',
    title: 'Walking to Health',
    subtitle: 'Pick a city or hiking route, inspect trail stats, download GPX/GeoJSON paths, and track your step XP.',
    liveSteps: 'Total Steps',
    liveDistance: 'Distance',
    liveCalories: 'Calories',
    xpEarned: 'XP Earned',
    xpProgressNote: 'Each phase reaching 10,000 steps awards +100 XP bonus',
    openQuestMap: 'Open Quest Map',
    filterAll: 'All Routes',
    filterCity: 'City',
    filterHiking: 'Hiking',
    estSteps: 'Est. Steps',
    elevation: 'Elevation',
    duration: 'Duration',
    downloadGpx: 'Download GPX',
    downloadGeoJson: 'Download GeoJSON',
    difficulty: { easy: 'Easy', moderate: 'Moderate', challenging: 'Challenging' },
  },
  de: {
    badge: 'Aktivität & Routen',
    title: 'Zu Fuß zur Gesundheit',
    subtitle: 'Wähle eine Stadt- oder Wanderroute, lade GPX/GeoJSON-Pfade herunter und verfolge deine Schritte & XP.',
    liveSteps: 'Schritte gesamt',
    liveDistance: 'Distanz',
    liveCalories: 'Kalorien',
    xpEarned: 'Verdiente XP',
    xpProgressNote: 'Jede Phase mit 10.000 Schritten bringt +100 XP Bonus',
    openQuestMap: 'Quest-Karte öffnen',
    filterAll: 'Alle Routen',
    filterCity: 'Stadt',
    filterHiking: 'Wandern',
    estSteps: 'Gesch. Schritte',
    elevation: 'Höhenmeter',
    duration: 'Dauer',
    downloadGpx: 'GPX laden',
    downloadGeoJson: 'GeoJSON laden',
    difficulty: { easy: 'Leicht', moderate: 'Mittel', challenging: 'Anspruchsvoll' },
  },
  tr: {
    badge: 'Aktivite ve Rotalar',
    title: 'Sağlık İçin Yürüyüş',
    subtitle: 'Şehir veya doğa yürüyüşü rotası seçin, GPX/GeoJSON dosyalarını indirin ve adım XP kazancınızı takip edin.',
    liveSteps: 'Toplam Adım',
    liveDistance: 'Mesafe',
    liveCalories: 'Kalori',
    xpEarned: 'Kazanılan XP',
    xpProgressNote: '10.000 adıma ulaşan her aşama +100 XP bonus kazandırır',
    openQuestMap: 'Quest Haritasını Aç',
    filterAll: 'Tüm Rotalar',
    filterCity: 'Şehir',
    filterHiking: 'Doğa Yürüyüşü',
    estSteps: 'Tahmini Adım',
    elevation: 'Yükselti',
    duration: 'Süre',
    downloadGpx: 'GPX İndir',
    downloadGeoJson: 'GeoJSON İndir',
    difficulty: { easy: 'Kolay', moderate: 'Orta', challenging: 'Zorlu' },
  },
};

export const WalkingToHealthView: React.FC<WalkingToHealthViewProps> = ({ lang, onOpenQuestMap }) => {
  const t = COPY[lang] || COPY.en;
  const [filter, setFilter] = useState<'all' | WalkingRouteCategory>('all');
  const [stats, setStats] = useState({
    totalSteps: 0,
    totalDistanceMeters: 0,
    totalCalories: 0,
    bonusXp: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const localSteps = localStorage.getItem('tuzla_quest_steps_by_phase');
        const localDist = localStorage.getItem('tuzla_quest_distance_meters_by_phase');
        const localCal = localStorage.getItem('tuzla_quest_calories_by_phase');
        const localXp = localStorage.getItem('tuzla_quest_step_bonus_xp');

        const [stepsRaw, distRaw, calRaw, xpRaw] = await Promise.all([
          localSteps !== null ? Promise.resolve({ value: localSteps }) : Preferences.get({ key: 'tuzla_quest_steps_by_phase' }),
          localDist !== null ? Promise.resolve({ value: localDist }) : Preferences.get({ key: 'tuzla_quest_distance_meters_by_phase' }),
          localCal !== null ? Promise.resolve({ value: localCal }) : Preferences.get({ key: 'tuzla_quest_calories_by_phase' }),
          localXp !== null ? Promise.resolve({ value: localXp }) : Preferences.get({ key: 'tuzla_quest_step_bonus_xp' }),
        ]);

        const stepsMap = parsePhaseNumberMap(stepsRaw.value, true);
        const distMap = parsePhaseNumberMap(distRaw.value, false);
        const calMap = parsePhaseNumberMap(calRaw.value, false);

        setStats({
          totalSteps: stepsMap[1] + stepsMap[2] + stepsMap[3] + stepsMap[4],
          totalDistanceMeters: distMap[1] + distMap[2] + distMap[3] + distMap[4],
          totalCalories: calMap[1] + calMap[2] + calMap[3] + calMap[4],
          bonusXp: Math.max(0, Number(xpRaw.value) || 0),
        });
      } catch {
        // Ignore storage errors
      }
    };

    loadStats();
    window.addEventListener('tuzla-steps-updated', loadStats);
    window.addEventListener('tuzla-step-xp-updated', loadStats);
    return () => {
      window.removeEventListener('tuzla-steps-updated', loadStats);
      window.removeEventListener('tuzla-step-xp-updated', loadStats);
    };
  }, []);

  const filteredRoutes = useMemo(() => {
    if (filter === 'all') return WALKING_ROUTES;
    return WALKING_ROUTES.filter((r) => r.category === filter);
  }, [filter]);

  const formatDist = (meters: number) =>
    meters >= 1000 ? `${(meters / 1000).toFixed(2)} km` : `${Math.round(meters)} m`;

  return (
    <div className="w-full space-y-6 pb-8">
      {/* Hero + Live Step Counter Results */}
      <div className="rounded-[2rem] border border-emerald-200/60 bg-gradient-to-br from-slate-900 via-blue-950 to-emerald-950 p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-black uppercase tracking-widest text-emerald-300 border border-emerald-400/30">
              <Footprints className="h-3.5 w-3.5" />
              {t.badge}
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight">{t.title}</h2>
            <p className="mt-1.5 max-w-2xl text-xs sm:text-sm text-blue-100/85 font-medium leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {onOpenQuestMap && (
            <button
              type="button"
              onClick={onOpenQuestMap}
              className="rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-slate-950 shadow-md hover:bg-amber-300 active:scale-95 transition-all"
            >
              {t.openQuestMap}
            </button>
          )}
        </div>

        {/* Live Step Counter Metrics */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 backdrop-blur-md">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">{t.liveSteps}</div>
            <div className="mt-1 text-xl sm:text-2xl font-black tabular-nums">{stats.totalSteps.toLocaleString()}</div>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 backdrop-blur-md">
            <div className="text-[10px] font-bold uppercase tracking-wider text-sky-200">{t.liveDistance}</div>
            <div className="mt-1 text-xl sm:text-2xl font-black tabular-nums">{formatDist(stats.totalDistanceMeters)}</div>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 backdrop-blur-md">
            <div className="text-[10px] font-bold uppercase tracking-wider text-orange-200">{t.liveCalories}</div>
            <div className="mt-1 text-xl sm:text-2xl font-black tabular-nums">{Math.round(stats.totalCalories)} kcal</div>
          </div>
          <div className="rounded-2xl bg-amber-400/15 border border-amber-300/35 p-3.5 backdrop-blur-md">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1">
              <Zap className="h-3 w-3" />
              {t.xpEarned}
            </div>
            <div className="mt-1 text-xl sm:text-2xl font-black tabular-nums text-amber-300">+{stats.bonusXp} XP</div>
          </div>
        </div>
        <p className="mt-3 text-[11px] font-semibold text-emerald-200/80">{t.xpProgressNote}</p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(['all', 'city', 'hiking'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-black uppercase tracking-wider border transition-colors ${
              filter === cat
                ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat === 'city' && <RouteIcon className="h-3.5 w-3.5" />}
            {cat === 'hiking' && <Mountain className="h-3.5 w-3.5" />}
            {cat === 'all' && <Activity className="h-3.5 w-3.5" />}
            <span>{cat === 'all' ? t.filterAll : cat === 'city' ? t.filterCity : t.filterHiking}</span>
          </button>
        ))}
      </div>

      {/* Routes List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredRoutes.map((route) => {
          const estSteps = estimateRouteSteps(route.distanceKm);
          const potentialXp = Math.floor(estSteps / STEPS_PER_XP_MILESTONE) * XP_PER_10K_MILESTONE;

          return (
            <div
              key={route.id}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider ${
                      route.category === 'city'
                        ? 'bg-sky-100 text-sky-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {route.category === 'city' ? <RouteIcon className="h-3 w-3" /> : <Mountain className="h-3 w-3" />}
                    {route.category === 'city' ? t.filterCity : t.filterHiking}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-700">
                    {t.difficulty[route.difficulty]}
                  </span>
                </div>

                <h3 className="text-lg font-black text-slate-950 leading-snug">
                  {route.name[lang] || route.name.en}
                </h3>
                <p className="mt-1.5 text-xs font-semibold text-slate-600 leading-relaxed">
                  {route.description[lang] || route.description.en}
                </p>

                {/* Route Stats */}
                <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-2">
                    <div className="text-xs font-black text-slate-900">{route.distanceKm} km</div>
                    <div className="text-[10px] font-bold text-slate-500">{t.liveDistance}</div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-2">
                    <div className="text-xs font-black text-slate-900">{estSteps.toLocaleString()}</div>
                    <div className="text-[10px] font-bold text-slate-500">{t.estSteps}</div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-2">
                    <div className="text-xs font-black text-slate-900 flex items-center justify-center gap-0.5">
                      <TrendingUp className="h-3 w-3 text-emerald-600" />
                      {route.elevationGainM}m
                    </div>
                    <div className="text-[10px] font-bold text-slate-500">{t.elevation}</div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-2">
                    <div className="text-xs font-black text-slate-900 flex items-center justify-center gap-0.5">
                      <Clock className="h-3 w-3 text-blue-600" />
                      {route.durationMin}m
                    </div>
                    <div className="text-[10px] font-bold text-slate-500">{t.duration}</div>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(route.highlights[lang] || route.highlights.en).map((h) => (
                    <span
                      key={h}
                      className="rounded-lg bg-blue-50/80 border border-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-900"
                    >
                      {h}
                    </span>
                  ))}
                  {potentialXp > 0 && (
                    <span className="rounded-lg bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-black text-amber-800">
                      +{potentialXp} XP
                    </span>
                  )}
                </div>
              </div>

              {/* GPX & GeoJSON Export */}
              <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => triggerFileDownload(`${route.id}.gpx`, buildRouteGpx(route), 'application/gpx+xml')}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 px-3 py-2 text-xs font-black text-white transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.downloadGpx}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    triggerFileDownload(`${route.id}.geojson`, buildRouteGeoJson(route), 'application/geo+json')
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 px-3 py-2 text-xs font-black text-white transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.downloadGeoJson}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WalkingToHealthView;

