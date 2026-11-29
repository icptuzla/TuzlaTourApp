import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { Language } from '../types';

interface OnlineVideoPlayerProps {
  src: string;
  lang: Language | string;
  className?: string;
  autoPlay?: boolean;
  controls?: boolean;
  playsInline?: boolean;
  preload?: 'none' | 'metadata' | 'auto';
}

const OFFLINE_VIDEO_MESSAGES: Record<string, { title: string; subtitle: string }> = {
  bs: {
    title: 'Potrebna internet konekcija',
    subtitle: 'Ovaj video se učitava samo kada ste povezani na internet.',
  },
  en: {
    title: 'Internet connection required',
    subtitle: 'This video streams only when you are online.',
  },
  de: {
    title: 'Internetverbindung erforderlich',
    subtitle: 'Dieses Video wird nur geladen, wenn Sie online sind.',
  },
  tr: {
    title: 'İnternet bağlantısı gerekli',
    subtitle: 'Bu video yalnızca çevrimiçi olduğunuzda yüklenir.',
  },
};

/**
 * Streams a video only when the device is online and shows a localized offline notice otherwise.
 */
export const OnlineVideoPlayer: React.FC<OnlineVideoPlayerProps> = ({
  src,
  lang,
  className = 'w-full h-full object-contain',
  autoPlay = true,
  controls = true,
  playsInline = true,
  preload = 'auto',
}) => {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    setLoadFailed(false);
  }, [src]);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setLoadFailed(false);
    };
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!isOnline || loadFailed) {
    const copy = OFFLINE_VIDEO_MESSAGES[lang] ?? OFFLINE_VIDEO_MESSAGES.en;
    return (
      <div className="flex flex-col items-center justify-center gap-3 p-8 text-center text-slate-300 min-h-[220px]">
        <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/30 text-amber-400 flex items-center justify-center">
          <WifiOff className="w-6 h-6" />
        </div>
        <div className="space-y-1 max-w-xs">
          <p className="text-sm font-black text-white">{copy.title}</p>
          <p className="text-xs text-slate-400">{copy.subtitle}</p>
        </div>
      </div>
    );
  }

  return (
    <video
      src={src}
      autoPlay={autoPlay}
      controls={controls}
      playsInline={playsInline}
      preload={preload}
      onError={() => setLoadFailed(true)}
      className={className}
    />
  );
};

