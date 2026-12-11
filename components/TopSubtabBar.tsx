import {
  Bed,
  Bus,
  CheckSquare,
  Compass,
  Gamepad2,
  History as HistoryIcon,
  Map as MapIcon,
  QrCode,
  Trophy,
  Utensils,
} from 'lucide-react';
import type { ComponentType } from 'react';
import type { Language } from '../types';

export type MainCategory = 'city-guide' | 'tuzla-quest' | 'tour-info' | null;

export interface SubTabItem {
  path: string;
  label: Record<Language, string>;
  icon: ComponentType<{ className?: string }>;
}

export const CATEGORY_SUBTABS: Record<Exclude<MainCategory, null>, SubTabItem[]> = {
  'city-guide': [
    {
      path: '/city-guide',
      label: { en: 'Overview', bs: 'Pregled', de: 'Übersicht', tr: 'Genel Bakış' },
      icon: Compass,
    },
    {
      path: '/accommodation',
      label: { en: 'Hotels', bs: 'Smještaj', de: 'Unterkunft', tr: 'Konaklama' },
      icon: Bed,
    },
    {
      path: '/food',
      label: { en: 'Food', bs: 'Hrana', de: 'Essen', tr: 'Yemek' },
      icon: Utensils,
    },
    {
      path: '/history',
      label: { en: 'History', bs: 'Historija', de: 'Geschichte', tr: 'Tarih' },
      icon: HistoryIcon,
    },
  ],
  'tuzla-quest': [
    {
      path: '/map',
      label: { en: 'Map', bs: 'Mapa', de: 'Karte', tr: 'Harita' },
      icon: MapIcon,
    },
    {
      path: '/quest',
      label: { en: 'Quest', bs: 'Potraga', de: 'Quest', tr: 'Görev' },
      icon: Gamepad2,
    },
    {
      path: '/qr-scan',
      label: { en: 'QR Scan', bs: 'QR Sken', de: 'QR-Scan', tr: 'QR Tarama' },
      icon: QrCode,
    },
    {
      path: '/dashboard',
      label: { en: 'Dashboard', bs: 'Dashboard', de: 'Dashboard', tr: 'Panel' },
      icon: Trophy,
    },
  ],
  'tour-info': [
    {
      path: '/tour-info',
      label: { en: 'Overview', bs: 'Pregled', de: 'Übersicht', tr: 'Genel Bakış' },
      icon: Compass,
    },
    {
      path: '/transportation',
      label: { en: 'Transportation', bs: 'Prevoz', de: 'Transport', tr: 'Ulaşım' },
      icon: Bus,
    },
    {
      path: '/task-manager',
      label: { en: 'Planner', bs: 'Planer', de: 'Planer', tr: 'Planlayıcı' },
      icon: CheckSquare,
    },
  ],
};

export const getCategoryFromPath = (pathname: string): MainCategory => {
  if (['/city-guide', '/accommodation', '/food', '/history'].includes(pathname)) {
    return 'city-guide';
  }
  if (['/map', '/quest', '/qr-scan', '/dashboard', ].includes(pathname)) {
    return 'tuzla-quest';
  }
  if (['/tour-info', '/task-manager', '/transportation'].includes(pathname)) {
    return 'tour-info';
  }
  return null;
};
