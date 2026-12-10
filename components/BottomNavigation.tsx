import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Language } from '../types';
import {
  BookOpen,
  Gamepad2,
  Info,
} from 'lucide-react';
import { CATEGORY_SUBTABS, getCategoryFromPath, type MainCategory } from './TopSubtabBar';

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
    label: { en: 'City Guide', bs: 'Gradski Vodič', de: 'Stadtführer', tr: 'Şehir Rehberi' },
    icon: BookOpen,
  },
  {
    id: 'tuzla-quest',
    defaultPath: '/map',
    label: { en: 'Tuzla Quest', bs: 'Tuzla Quest', de: 'Tuzla Quest', tr: 'Tuzla Quest' },
    icon: Gamepad2,
  },
  {
    id: 'tour-info',
    defaultPath: '/transportation',
    label: { en: 'Tour Info', bs: 'Tour Info', de: 'Tour-Info', tr: 'Tur Bilgisi' },
    icon: Info,
  },
];

interface BottomNavigationProps {
  lang: Language;
  onOpenScanner: () => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ lang, onOpenScanner }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const [openCategory, setOpenCategory] = useState<Exclude<MainCategory, null> | null>(null);
  const activeCategory = getCategoryFromPath(location.pathname);

  useEffect(() => {
    if (!openCategory) return;

    const handleOutsidePointer = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenCategory(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenCategory(null);
    };

    document.addEventListener('pointerdown', handleOutsidePointer);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [openCategory]);

  useEffect(() => {
    setOpenCategory(null);
  }, [location.pathname]);

  const handleSubtabClick = (path: string) => {
    setOpenCategory(null);
    if (path === '/qr-scan') {
      onOpenScanner();
      return;
    }
    navigate(path);
  };

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="fixed bottom-0 left-0 right-0 z-[85] overflow-visible border-t border-sky-200/70 bg-gradient-to-r from-white/90 via-sky-50/88 to-blue-50/90 shadow-[0_-8px_28px_rgba(59,130,246,0.13),inset_0_2px_18px_rgba(37,99,235,0.42)] backdrop-blur-2xl"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/80 to-transparent" />
      <div className="relative mx-auto flex h-[55px] max-w-md items-center justify-around px-1">
        {MAIN_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeCategory === tab.id;
          const isOpen = openCategory === tab.id;
          const subtabs = CATEGORY_SUBTABS[tab.id];

          return (
            <div key={tab.id} className="relative flex h-full flex-1 items-center justify-center">
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    key={tab.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-[calc(100%+0.55rem)] left-1/2 z-[90] flex w-max -translate-x-1/2 flex-col-reverse items-center gap-1.5"
                    role="group"
                    aria-label={tab.label[lang] || tab.label.en}
                  >
                    {subtabs.map((subtab, index) => {
                      const SubIcon = subtab.icon;
                      const isSubtabActive = location.pathname === subtab.path
                        || (subtab.path === '/quest' && ['/ar', '/qr-scan'].includes(location.pathname))
                        || (subtab.path === '/qr-scan' && location.pathname === '/quest')
                        || (subtab.path === '/dashboard' && location.pathname === '/admin');

                      return (
                        <motion.button
                          key={subtab.path}
                          type="button"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            transition: {
                              delay: index * 0.05,
                              duration: 0.17,
                              ease: 'easeOut',
                            },
                          }}
                          exit={{ opacity: 0, y: 6, transition: { duration: 0.1, ease: 'easeIn' } }}
                          onClick={() => handleSubtabClick(subtab.path)}
                          className={`flex min-h-[48px] w-max max-w-[min(85vw,22.8rem)] items-center gap-2 rounded-full border-2 bg-white/85 px-3.5 py-1.5 text-left text-xs backdrop-blur-md transition-colors duration-150 shadow-[inset_0_0_16px_rgba(37,99,235,0.2),0_6px_15px_rgba(15,23,42,0.14)] ${
                            isSubtabActive
                              ? 'border-amber-500 font-extrabold text-amber-700'
                              : 'border-sky-400/80 font-bold text-blue-950'
                          }`}
                        >
                          <SubIcon className={`h-5 w-5 shrink-0 ${isSubtabActive ? 'text-amber-600' : 'text-blue-900'}`} />
                          <span className="whitespace-nowrap">{subtab.label[lang] || subtab.label.en}</span>
                        </motion.button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="button"
                aria-expanded={isOpen}
                aria-haspopup="true"
                onClick={() => setOpenCategory((current) => current === tab.id ? null : tab.id)}
                className="group flex h-full w-full select-none flex-col items-center justify-center gap-0.5 outline-none transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              >
                <span className={`relative flex h-7 w-14 items-center justify-center rounded-full border transition-all duration-200 ${
                  isActive || isOpen
                    ? 'border-sky-200/70 bg-gradient-to-r from-blue-700 to-blue-800 shadow-md shadow-blue-900/20'
                    : 'border-transparent bg-white/35 group-hover:bg-white/75'
                }`}>
                  <Icon className={`relative z-10 h-5 w-5 transition-transform duration-200 group-hover:scale-105 ${
                    isActive || isOpen ? 'text-amber-300' : 'text-slate-600'
                  }`} />
                </span>
                <span className={`text-[11px] leading-none tracking-tight ${
                  isActive || isOpen ? 'font-black text-blue-950' : 'font-bold text-slate-600'
                }`}>
                  {tab.label[lang] || tab.label.en}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </nav>
  );
};

export default React.memo(BottomNavigation);
