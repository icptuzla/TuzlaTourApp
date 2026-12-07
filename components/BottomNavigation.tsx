import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { BookOpen, Gamepad2, Info } from 'lucide-react';
import { getCategoryFromPath, MainCategory } from './TopSubtabBar';

interface MainTabConfig {
    id: Exclude<MainCategory, null>;
    defaultPath: string;
    label: Record<Language, string>;
    icon: React.ComponentType<{ className?: string }>;
}

const MAIN_TABS: MainTabConfig[] = [
    {
        id: 'city-guide',
        defaultPath: '/city-guide',
        label: {
            en: 'City Guide',
            bs: 'Gradski Vodič',
            de: 'Stadtführer',
            tr: 'Şehir Rehberi',
        },
        icon: BookOpen,
    },
    {
        id: 'tuzla-quest',
        defaultPath: '/map',
        label: {
            en: 'Tuzla Quest',
            bs: 'Tuzla Quest',
            de: 'Tuzla Quest',
            tr: 'Tuzla Quest',
        },
        icon: Gamepad2,
    },
    {
        id: 'tour-info',
        defaultPath: '/task-manager',
        label: {
            en: 'Tour Info',
            bs: 'Tour Info',
            de: 'Tour-Info',
            tr: 'Tur Bilgisi',
        },
        icon: Info,
    },
];

interface BottomNavigationProps {
    lang: Language;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ lang }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const activeCategory = getCategoryFromPath(location.pathname);

    const handleTabClick = (tab: MainTabConfig) => {
        if (activeCategory === tab.id) {
            if (location.pathname !== tab.defaultPath) {
                navigate(tab.defaultPath);
            }
        } else {
            navigate(tab.defaultPath);
        }
    };

    return (
        <nav
            aria-label="Bottom Navigation"
            className="fixed bottom-0 left-0 right-0 z-[85] bg-gradient-to-r from-sky-50/95 via-blue-50/90 to-sky-100/95 backdrop-blur-xl border-t border-sky-300/70 shadow-[0_-8px_30px_rgba(56,189,248,0.22)] overflow-hidden"
            style={{
                paddingBottom: 'env(safe-area-inset-bottom, 0px)',
            }}
        >
            {/* Light Blue Glossy Glass Highlight & Sheen */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-sky-300/90 to-transparent shadow-[0_0_10px_#38bdf8]" />
            <div className="pointer-events-none absolute -top-12 left-1/4 w-40 h-20 bg-sky-300/20 blur-2xl rounded-full" />
            <div className="pointer-events-none absolute -bottom-10 right-1/4 w-48 h-20 bg-blue-400/15 blur-2xl rounded-full" />

            <div className="relative max-w-md mx-auto h-16 px-4 flex items-center justify-around">
                {MAIN_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeCategory === tab.id;
                    const labelText = tab.label[lang] || tab.label.en;

                    return (
                        <button
                            key={tab.id}
                            onClick={() => handleTabClick(tab)}
                            className={`relative flex flex-col items-center justify-center flex-1 h-full py-1 transition-all duration-200 group active:scale-95 select-none focus:outline-none`}
                        >
                            {/* Active Indicator Pill */}
                            <div className="relative flex items-center justify-center w-14 h-8 rounded-full transition-colors duration-200">
                                {isActive && (
                                    <motion.div
                                        layoutId="activeBottomTabPill"
                                        className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-full shadow-md shadow-blue-900/35 border border-sky-300/30"
                                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                                    />
                                )}
                                <Icon
                                    className={`relative z-10 w-5 h-5 transition-transform duration-200 ${isActive
                                            ? 'text-amber-400 scale-110'
                                            : 'text-slate-600 group-hover:text-blue-900 group-hover:scale-105'
                                        }`}
                                />
                            </div>

                            {/* Label */}
                            <span
                                className={`text-[11px] tracking-tight transition-all duration-200 mt-0.5 ${isActive
                                        ? 'font-black text-blue-950 scale-105 drop-shadow-xs'
                                        : 'font-extrabold text-slate-600 group-hover:text-slate-900'
                                    }`}
                            >
                                {labelText}
                            </span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

export default React.memo(BottomNavigation);
