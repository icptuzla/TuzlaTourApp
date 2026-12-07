import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Language } from '../types';
import {
    Compass,
    Bed,
    Utensils,
    History as HistoryIcon,
    Map as MapIcon,
    Gamepad2,
    CheckSquare,
    Bus,
    QrCode,

} from 'lucide-react';

interface SubTabItem {
    path: string;
    label: Record<Language, string>;
    icon: React.ComponentType<{ className?: string }>;
    rightIcon?: React.ComponentType<{ className?: string }>;
}

export type MainCategory = 'city-guide' | 'tuzla-quest' | 'tour-info' | null;

const CATEGORY_SUBTABS: Record<Exclude<MainCategory, null>, SubTabItem[]> = {
    'city-guide': [
        {
            path: '/city-guide',
            label: { en: 'Overview', bs: 'Pregled', de: 'Übersicht', tr: 'Genel Bakış' },
            icon: Compass,
        },
        {
            path: '/accommodation',
            label: { en: 'Accommodation', bs: 'Smještaj', de: 'Unterkunft', tr: 'Konaklama' },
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
            path: '/dashboard',
            label: { en: 'QR Scan', bs: 'QR Sken', de: 'QR-Scan', tr: 'QR Tarama' },
            icon: QrCode,

        },
    ],
    'tour-info': [
        {
            path: '/task-manager',
            label: { en: 'Planner', bs: 'Planer', de: 'Planer', tr: 'Planlayıcı' },
            icon: CheckSquare,
        },
        {
            path: '/transportation',
            label: { en: 'Transportation', bs: 'Prevoz', de: 'Transport', tr: 'Ulaşım' },
            icon: Bus,
        },
    ],
};

export const getCategoryFromPath = (pathname: string): MainCategory => {
    if (['/city-guide', '/accommodation', '/food', '/history'].includes(pathname)) {
        return 'city-guide';
    }
    if (['/map', '/quest', '/qr-scan', '/dashboard', '/admin', '/ar'].includes(pathname)) {
        return 'tuzla-quest';
    }
    if (['/task-manager', '/transportation'].includes(pathname)) {
        return 'tour-info';
    }
    return null;
};

interface TopSubtabBarProps {
    lang: Language;
}

const TopSubtabBar: React.FC<TopSubtabBarProps> = ({ lang }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const category = getCategoryFromPath(location.pathname);

    if (!category) return null;

    const subtabs = CATEGORY_SUBTABS[category];

    return (
        <div className="sticky top-0 z-[70] w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
            <div className="max-w-4xl mx-auto px-2 py-1.5 flex items-center overflow-x-auto hide-scrollbar scroll-smooth">
                <div className="flex items-center gap-1.5 min-w-full sm:min-w-0 sm:mx-auto">
                    {subtabs.map((subtab) => {
                        const Icon = subtab.icon;
                        const RightIcon = subtab.rightIcon;
                        const isActive =
                            location.pathname === subtab.path ||
                            (subtab.path === '/quest' && ['/qr-scan', '/ar'].includes(location.pathname)) ||
                            (subtab.path === '/dashboard' && location.pathname === '/admin');

                        const labelText = subtab.label[lang] || subtab.label.en;

                        return (
                            <button
                                key={subtab.path}
                                onClick={() => navigate(subtab.path)}
                                className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 select-none whitespace-nowrap active:scale-95 ${isActive
                                    ? 'text-white shadow-md shadow-blue-500/25'
                                    : 'text-slate-600 hover:text-blue-900 hover:bg-slate-100/80'
                                    }`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeSubtabPill"
                                        className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-full"
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10 flex items-center gap-1.5">
                                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-slate-500'}`} />
                                    <span>{labelText}</span>
                                    {RightIcon && (
                                        <RightIcon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-slate-500'}`} />
                                    )}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default React.memo(TopSubtabBar);
